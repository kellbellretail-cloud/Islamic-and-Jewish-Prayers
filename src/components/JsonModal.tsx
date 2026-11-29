import { useState, DragEvent, ChangeEvent } from 'react';
import { PrayerDataset } from '../types';
import { 
  X, 
  Copy, 
  Check, 
  Download, 
  Upload, 
  FileText, 
  AlertCircle, 
  CheckCircle,
  RotateCcw,
  Sparkles
} from 'lucide-react';

interface JsonModalProps {
  isOpen: boolean;
  onClose: () => void;
  dataset: PrayerDataset;
  onUpdateDataset: (newDataset: PrayerDataset) => void;
  onResetDefault: () => void;
}

export function JsonModal({
  isOpen,
  onClose,
  dataset,
  onUpdateDataset,
  onResetDefault
}: JsonModalProps) {
  const [activeTab, setActiveTab] = useState<'view' | 'import' | 'schema'>('view');
  const [copied, setCopied] = useState(false);
  const [pastedJson, setPastedJson] = useState('');
  const [parseError, setParseError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  if (!isOpen) return null;

  const jsonString = JSON.stringify(dataset, null, 2);

  const handleCopy = () => {
    navigator.clipboard.writeText(jsonString);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${dataset.title.toLowerCase().replace(/\s+/g, '_')}_prayers.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const validateAndApplyJson = (rawText: string) => {
    setParseError(null);
    setSuccessMessage(null);
    try {
      const parsed = JSON.parse(rawText);

      // Validate structure
      if (!parsed || typeof parsed !== 'object') {
        throw new Error("JSON root must be a valid object.");
      }

      // Check if it's already a full PrayerDataset
      if (parsed.lists && (parsed.lists.obligatory || parsed.lists.voluntary)) {
        onUpdateDataset(parsed as PrayerDataset);
        setSuccessMessage("Successfully imported structured prayer lists!");
        return;
      }

      // Or if it's an object with { obligatory: [...], voluntary: [...] }
      if (parsed.obligatory || parsed.voluntary) {
        const normalized: PrayerDataset = {
          title: parsed.title || "Custom Prayer Collection",
          tradition: parsed.tradition || "Custom Tradition",
          description: parsed.description || "Imported custom prayer lists",
          version: "1.0.0",
          lists: {
            obligatory: {
              id: 'obligatory',
              title: parsed.obligatoryTitle || 'Obligatory Prayers',
              subtitle: 'Mandatory prayer list',
              badge: 'Obligatory',
              description: 'Imported list of core prayers',
              prayers: Array.isArray(parsed.obligatory) ? parsed.obligatory : []
            },
            voluntary: {
              id: 'voluntary',
              title: parsed.voluntaryTitle || 'Voluntary Prayers',
              subtitle: 'Supererogatory prayer list',
              badge: 'Voluntary',
              description: 'Imported list of voluntary prayers',
              prayers: Array.isArray(parsed.voluntary) ? parsed.voluntary : []
            }
          }
        };
        onUpdateDataset(normalized);
        setSuccessMessage("Successfully parsed and normalized prayer lists!");
        return;
      }

      throw new Error("JSON must contain 'lists.obligatory' and 'lists.voluntary' or top-level 'obligatory' and 'voluntary' arrays.");
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : "Invalid JSON format";
      setParseError(`JSON Syntax / Schema Error: ${errorMsg}`);
    }
  };

  const handleFileDrop = (e: DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const content = event.target?.result as string;
        setPastedJson(content);
        validateAndApplyJson(content);
      };
      reader.readAsText(file);
    }
  };

  const handleFileInput = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const content = event.target?.result as string;
        setPastedJson(content);
        validateAndApplyJson(content);
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-xs">
      <div 
        className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl border border-stone-200 overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Bar */}
        <div className="px-6 py-4 border-b border-stone-200 flex items-center justify-between bg-stone-50">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-stone-900 text-amber-400">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-stone-900">
                JSON Data Hub & App Builder Dropzone
              </h2>
              <p className="text-xs text-stone-500">
                Complete structured dataset with both prayer lists ready to drop into any app builder
              </p>
            </div>
          </div>

          <button
            type="button"
            id="close-json-modal-btn"
            onClick={onClose}
            className="p-1.5 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-stone-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Tabs */}
        <div className="px-6 pt-3 border-b border-stone-200 bg-white flex items-center justify-between">
          <div className="flex gap-2">
            <button
              id="tab-view-json"
              onClick={() => setActiveTab('view')}
              className={`pb-3 px-3 text-xs font-semibold border-b-2 transition-colors ${
                activeTab === 'view'
                  ? 'border-amber-600 text-amber-900'
                  : 'border-transparent text-stone-500 hover:text-stone-900'
              }`}
            >
              Structured JSON Export
            </button>
            <button
              id="tab-import-json"
              onClick={() => setActiveTab('import')}
              className={`pb-3 px-3 text-xs font-semibold border-b-2 transition-colors inline-flex items-center gap-1.5 ${
                activeTab === 'import'
                  ? 'border-amber-600 text-amber-900'
                  : 'border-transparent text-stone-500 hover:text-stone-900'
              }`}
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Drop or Paste Custom JSON</span>
            </button>
            <button
              id="tab-schema-guide"
              onClick={() => setActiveTab('schema')}
              className={`pb-3 px-3 text-xs font-semibold border-b-2 transition-colors ${
                activeTab === 'schema'
                  ? 'border-amber-600 text-amber-900'
                  : 'border-transparent text-stone-500 hover:text-stone-900'
              }`}
            >
              Schema Specifications
            </button>
          </div>

          {/* Quick Actions for View mode */}
          {activeTab === 'view' && (
            <div className="flex items-center gap-2 pb-2">
              <button
                type="button"
                id="copy-all-json-btn"
                onClick={handleCopy}
                className="inline-flex items-center gap-1 px-3 py-1 text-xs font-medium rounded-md bg-stone-100 hover:bg-stone-200 text-stone-800 border border-stone-300 transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-emerald-700">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-stone-600" />
                    <span>Copy JSON</span>
                  </>
                )}
              </button>

              <button
                type="button"
                id="download-json-btn"
                onClick={handleDownload}
                className="inline-flex items-center gap-1 px-3 py-1 text-xs font-medium rounded-md bg-amber-700 hover:bg-amber-800 text-white shadow-xs transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download .json</span>
              </button>
            </div>
          )}
        </div>

        {/* Tab Content Body */}
        <div className="p-6 overflow-y-auto flex-1 bg-stone-50/50">
          {activeTab === 'view' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-stone-500">
                <span>
                  Ready to copy and paste directly into React, Vue, Flutter, iOS/Android, or backend APIs.
                </span>
                <span className="font-mono text-[11px] text-stone-400">
                  {jsonString.length.toLocaleString()} characters
                </span>
              </div>
              <div className="relative rounded-xl border border-stone-200 bg-stone-900 overflow-hidden shadow-inner">
                <pre className="p-4 text-xs font-mono text-stone-200 overflow-x-auto max-h-[50vh] leading-relaxed select-all scrollbar-thin">
                  <code>{jsonString}</code>
                </pre>
              </div>
            </div>
          )}

          {activeTab === 'import' && (
            <div className="space-y-4">
              {/* Drag and drop zone */}
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleFileDrop}
                className={`border-2 border-dashed rounded-xl p-6 text-center transition-all ${
                  isDragging
                    ? 'border-amber-600 bg-amber-50/80'
                    : 'border-stone-300 hover:border-amber-500 bg-white'
                }`}
              >
                <Upload className="w-8 h-8 text-stone-400 mx-auto mb-2" />
                <h4 className="text-sm font-semibold text-stone-800">
                  Drop your JSON file here
                </h4>
                <p className="text-xs text-stone-500 mt-1">
                  Drag and drop any .json file with your custom prayer names, meanings, and timings
                </p>
                <div className="mt-3">
                  <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-medium border border-stone-300">
                    <span>Browse File</span>
                    <input
                      type="file"
                      accept=".json"
                      onChange={handleFileInput}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              {/* Paste Textarea */}
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                  Or paste raw JSON content below:
                </label>
                <textarea
                  id="paste-json-textarea"
                  value={pastedJson}
                  onChange={(e) => setPastedJson(e.target.value)}
                  placeholder={`{\n  "lists": {\n    "obligatory": { "prayers": [...] },\n    "voluntary": { "prayers": [...] }\n  }\n}`}
                  rows={8}
                  className="w-full p-3 font-mono text-xs rounded-xl border border-stone-300 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 bg-white shadow-xs"
                />
              </div>

              {/* Alerts */}
              {parseError && (
                <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 flex-shrink-0 text-rose-600 mt-0.5" />
                  <div>
                    <span className="font-semibold">Validation Error:</span> {parseError}
                  </div>
                </div>
              )}

              {successMessage && (
                <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 flex-shrink-0 text-emerald-600" />
                  <span>{successMessage}</span>
                </div>
              )}

              {/* Bottom Buttons */}
              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={onResetDefault}
                  className="inline-flex items-center gap-1 text-xs text-stone-500 hover:text-stone-800 font-medium"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset to standard default</span>
                </button>

                <button
                  type="button"
                  id="apply-pasted-json-btn"
                  onClick={() => validateAndApplyJson(pastedJson)}
                  disabled={!pastedJson.trim()}
                  className="px-4 py-2 rounded-lg bg-amber-700 hover:bg-amber-800 text-white text-xs font-semibold shadow-xs disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Validate & Load Into App
                </button>
              </div>
            </div>
          )}

          {activeTab === 'schema' && (
            <div className="space-y-4 text-xs text-stone-700">
              <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-xs">
                <h4 className="font-bold text-sm text-stone-900 mb-2 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-600" />
                  Standard Schema Specifications
                </h4>
                <p className="text-stone-600 leading-relaxed mb-3">
                  The dataset contains two structured lists: <code className="bg-stone-100 px-1 py-0.5 rounded text-amber-900">lists.obligatory</code> and <code className="bg-stone-100 px-1 py-0.5 rounded text-teal-900">lists.voluntary</code>. Each prayer in the lists adheres to the following interface:
                </p>
                <div className="bg-stone-900 text-stone-200 font-mono p-3 rounded-lg text-[11px] overflow-x-auto">
                  <pre>{`interface PrayerItem {
  id: string;                    // Unique identifier (e.g. "fajr")
  name: string;                  // Common romanized name (e.g. "Fajr")
  nativeName?: string;           // Original script (e.g. "صلاة الفجر")
  meaning: string;               // Direct translation / meaning (e.g. "The Dawn")
  etymology?: string;            // Linguistic root & derivation
  timingPeriod: string;          // 'dawn' | 'morning' | 'noon' | 'afternoon' | 'sunset' | 'night'
  generalTiming: string;         // Canonical / celestial description of the window
  approxWindow: string;          // Approximate clock interval (e.g. "05:00 AM – 06:15 AM")
  solarPosition: string;         // Celestial sun marker (e.g. "True dawn until sunrise")
  rakatsDescription?: string;    // Liturgical structure / units
  significance: string;          // Spiritual purpose and theological focus
  virtues: string[];             // Traditional benefits and blessings
  keyReference?: {
    text: string;                // Canonical source text / quote
    source: string;              // Scripture or hadith reference
  };
}`}</pre>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
