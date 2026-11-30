import { useState, DragEvent, ChangeEvent } from 'react';
import { PrayerDataset } from '../types';
import {
  X,
  Copy,
  Check,
  Download,
  Upload,
  AlertCircle,
  CheckCircle,
  RotateCcw,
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
  onResetDefault,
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

      if (!parsed || typeof parsed !== 'object') {
        throw new Error('JSON root must be a valid object.');
      }

      if (parsed.lists && (parsed.lists.obligatory || parsed.lists.voluntary)) {
        onUpdateDataset(parsed as PrayerDataset);
        setSuccessMessage('Successfully imported structured prayer lists.');
        return;
      }

      if (parsed.obligatory || parsed.voluntary) {
        const normalized: PrayerDataset = {
          title: parsed.title || 'Custom Prayer Collection',
          tradition: parsed.tradition || 'Custom Tradition',
          description: parsed.description || 'Imported custom prayer lists',
          version: '1.0.0',
          lists: {
            obligatory: {
              id: 'obligatory',
              title: parsed.obligatoryTitle || 'Prescribed Prayers',
              subtitle: 'Core prayer list',
              badge: 'Prescribed',
              description: 'Imported list of core prayers',
              prayers: Array.isArray(parsed.obligatory) ? parsed.obligatory : [],
            },
            voluntary: {
              id: 'voluntary',
              title: parsed.voluntaryTitle || 'Devotional & Praise Prayers',
              subtitle: 'Voluntary prayer list',
              badge: 'Devotional',
              description: 'Imported list of voluntary prayers',
              prayers: Array.isArray(parsed.voluntary) ? parsed.voluntary : [],
            },
          },
        };
        onUpdateDataset(normalized);
        setSuccessMessage('Successfully parsed and loaded prayer lists.');
        return;
      }

      throw new Error(
        "JSON must contain 'lists.obligatory' and 'lists.voluntary' or top-level 'obligatory' and 'voluntary' arrays."
      );
    } catch (err: unknown) {
      const errorMsg =
        err instanceof Error ? err.message : 'Invalid JSON format';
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
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/55 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="bg-[#FCFBF8] w-full max-w-4xl rounded-xl shadow-xl border border-[#E4DDD0] overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="px-6 py-4 border-b border-[#E4DDD0] flex items-center justify-between bg-[#F8F5EF]">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-stone-900">
              Structured Prayer JSON Archive
            </h2>
            <p className="text-xs text-stone-600">
              Export the active Abrahamic dataset or import custom prayer JSON lists
            </p>
          </div>

          <button
            type="button"
            id="close-json-modal-btn"
            onClick={onClose}
            className="p-2 rounded-lg text-stone-500 hover:text-stone-900 hover:bg-stone-200/60 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="px-6 pt-3 border-b border-[#E4DDD0] bg-white flex flex-wrap items-center justify-between gap-2">
          <div className="flex gap-4">
            <button
              type="button"
              id="tab-view-json"
              onClick={() => setActiveTab('view')}
              className={`pb-3 text-xs font-semibold border-b-2 transition-colors ${
                activeTab === 'view'
                  ? 'border-amber-800 text-amber-900'
                  : 'border-transparent text-stone-500 hover:text-stone-900'
              }`}
            >
              Export JSON
            </button>
            <button
              type="button"
              id="tab-import-json"
              onClick={() => setActiveTab('import')}
              className={`pb-3 text-xs font-semibold border-b-2 transition-colors inline-flex items-center gap-1.5 ${
                activeTab === 'import'
                  ? 'border-amber-800 text-amber-900'
                  : 'border-transparent text-stone-500 hover:text-stone-900'
              }`}
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Import Custom JSON</span>
            </button>
            <button
              type="button"
              id="tab-schema-guide"
              onClick={() => setActiveTab('schema')}
              className={`pb-3 text-xs font-semibold border-b-2 transition-colors ${
                activeTab === 'schema'
                  ? 'border-amber-800 text-amber-900'
                  : 'border-transparent text-stone-500 hover:text-stone-900'
              }`}
            >
              Schema Specification
            </button>
          </div>

          {activeTab === 'view' && (
            <div className="flex items-center gap-2 pb-2">
              <button
                type="button"
                id="copy-all-json-btn"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md bg-white hover:bg-stone-100 text-stone-800 border border-[#E4DDD0] transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-700" />
                    <span className="text-emerald-800">Copied</span>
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
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md bg-amber-900 hover:bg-amber-800 text-stone-50 transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download .json</span>
              </button>
            </div>
          )}
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto flex-1 bg-[#F8F5EF]/60">
          {activeTab === 'view' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-stone-600">
                <span>
                  Active dataset: <strong className="text-stone-900">{dataset.title}</strong>
                </span>
                <span className="font-mono text-[11px] text-stone-500">
                  {jsonString.length.toLocaleString()} characters
                </span>
              </div>
              <div className="rounded-xl border border-[#E4DDD0] bg-stone-900 overflow-hidden">
                <pre className="p-4 text-xs font-mono text-stone-200 overflow-x-auto max-h-[50vh] leading-relaxed select-all">
                  <code>{jsonString}</code>
                </pre>
              </div>
            </div>
          )}

          {activeTab === 'import' && (
            <div className="space-y-4">
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleFileDrop}
                className={`border-2 border-dashed rounded-xl p-6 text-center transition-colors ${
                  isDragging
                    ? 'border-amber-800 bg-amber-50/70'
                    : 'border-stone-300 hover:border-stone-500 bg-white'
                }`}
              >
                <Upload className="w-7 h-7 text-stone-400 mx-auto mb-2" />
                <h4 className="text-sm font-semibold text-stone-800">
                  Drop a JSON file here
                </h4>
                <p className="text-xs text-stone-500 mt-1">
                  Import custom prayer names, meanings, and solar timings
                </p>
                <div className="mt-3">
                  <label className="cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-medium border border-stone-300">
                    <span>Choose File</span>
                    <input
                      type="file"
                      accept=".json"
                      onChange={handleFileInput}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                  Or paste JSON below:
                </label>
                <textarea
                  id="paste-json-textarea"
                  value={pastedJson}
                  onChange={(e) => setPastedJson(e.target.value)}
                  placeholder={`{\n  "lists": {\n    "obligatory": { "prayers": [...] },\n    "voluntary": { "prayers": [...] }\n  }\n}`}
                  rows={8}
                  className="w-full p-3 font-mono text-xs rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-amber-800 bg-white"
                />
              </div>

              {parseError && (
                <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-900 text-xs flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 flex-shrink-0 text-rose-700 mt-0.5" />
                  <div>{parseError}</div>
                </div>
              )}

              {successMessage && (
                <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 flex-shrink-0 text-emerald-700" />
                  <span>{successMessage}</span>
                </div>
              )}

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={onResetDefault}
                  className="inline-flex items-center gap-1.5 text-xs text-stone-600 hover:text-stone-900 font-medium"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset to Abrahamic Compendium</span>
                </button>

                <button
                  type="button"
                  id="apply-pasted-json-btn"
                  onClick={() => validateAndApplyJson(pastedJson)}
                  disabled={!pastedJson.trim()}
                  className="px-4 py-2 rounded-lg bg-amber-900 hover:bg-amber-800 text-stone-50 text-xs font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Load JSON
                </button>
              </div>
            </div>
          )}

          {activeTab === 'schema' && (
            <div className="bg-white p-5 rounded-xl border border-[#E4DDD0] text-xs text-stone-700 space-y-3">
              <h4 className="font-serif text-lg font-semibold text-stone-900">
                PrayerItem TypeScript Interface
              </h4>
              <p className="text-stone-600 leading-relaxed">
                Each prayer entry supports cross-tradition attribution, worship mode tagging, posture notes, and canonical quotes:
              </p>
              <div className="bg-stone-900 text-stone-200 font-mono p-4 rounded-lg text-[11px] overflow-x-auto">
                <pre>{`interface PrayerItem {
  id: string;
  name: string;
  nativeName?: string;
  tradition?: 'judaism' | 'christianity' | 'islam';
  worshipMode?: 'liturgical-hours' | 'praise-thanksgiving' | 'psalms-recitation' | 'contemplation-vigil' | 'posture-submission';
  meaning: string;
  etymology?: string;
  timingPeriod: 'dawn' | 'morning' | 'noon' | 'afternoon' | 'sunset' | 'night' | 'anytime';
  generalTiming: string;
  approxWindow: string;
  solarPosition: string;
  rakatsDescription?: string;
  postureAndPractice?: string;
  significance: string;
  sharedAbrahamicEcho?: string;
  samplePrayerLine?: { text: string; transliteration?: string; translation: string };
  virtues: string[];
  keyReference?: { text: string; source: string };
}`}</pre>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
