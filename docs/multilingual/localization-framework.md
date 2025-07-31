# NC Lock Management Localization Framework

## Overview

This document establishes a comprehensive localization framework for the NC Lock Management documentation ecosystem, enabling support for multiple languages and cultural contexts while maintaining consistency and quality across all localized content.

## Supported Languages and Regions

### Primary Language Support (Tier 1)

| Language | Code | Region | Writing Direction | Character Set | Status |
|----------|------|--------|-------------------|---------------|---------|
| English | en-US | United States | LTR | Latin | Complete |
| Spanish | es-ES | Spain | LTR | Latin | Complete |
| French | fr-FR | France | LTR | Latin | Complete |
| German | de-DE | Germany | LTR | Latin | Complete |
| Portuguese | pt-BR | Brazil | LTR | Latin | In Progress |
| Italian | it-IT | Italy | LTR | Latin | In Progress |

### Secondary Language Support (Tier 2)

| Language | Code | Region | Writing Direction | Character Set | Status |
|----------|------|--------|-------------------|---------------|---------|
| Simplified Chinese | zh-CN | China | LTR | CJK | Planned |
| Traditional Chinese | zh-TW | Taiwan | LTR | CJK | Planned |
| Japanese | ja-JP | Japan | LTR | CJK | Planned |
| Korean | ko-KR | South Korea | LTR | Hangul | Planned |
| Russian | ru-RU | Russia | LTR | Cyrillic | Planned |
| Arabic | ar-SA | Saudi Arabia | RTL | Arabic | Planned |

### Expansion Languages (Tier 3)

Planning for additional languages based on user demand and business requirements:
- Dutch (nl-NL)
- Swedish (sv-SE)
- Norwegian (no-NO)
- Polish (pl-PL)
- Czech (cs-CZ)
- Hungarian (hu-HU)

## Localization Architecture

### Content Management Structure

```yaml
# Localization directory structure
docs/
├── en/                          # English (default)
│   ├── user/
│   ├── admin/
│   ├── developer/
│   └── training/
├── es/                          # Spanish
│   ├── user/
│   ├── admin/
│   ├── developer/
│   └── training/
├── fr/                          # French
│   ├── user/
│   ├── admin/
│   ├── developer/
│   └── training/
├── shared/                      # Language-independent assets
│   ├── images/
│   ├── diagrams/
│   └── videos/
└── templates/                   # Localization templates
    ├── user-guide-template.md
    ├── admin-guide-template.md
    └── training-template.md
```

### Translation Management System

```javascript
class LocalizationManager {
    constructor() {
        this.supportedLanguages = ['en', 'es', 'fr', 'de', 'pt', 'it'];
        this.defaultLanguage = 'en';
        this.fallbackLanguage = 'en';
        this.translationCache = new Map();
        this.contentVersions = new Map();
    }

    async getLocalizedContent(contentId, targetLanguage = this.defaultLanguage) {
        const cacheKey = `${contentId}_${targetLanguage}`;
        
        // Check cache first
        if (this.translationCache.has(cacheKey)) {
            const cached = this.translationCache.get(cacheKey);
            if (this.isCacheValid(cached)) {
                return cached.content;
            }
        }

        try {
            // Try to load native translation
            const content = await this.loadNativeTranslation(contentId, targetLanguage);
            this.cacheContent(cacheKey, content);
            return content;
        } catch (error) {
            // Fall back to default language
            if (targetLanguage !== this.fallbackLanguage) {
                console.warn(`Translation not available for ${contentId} in ${targetLanguage}, falling back to ${this.fallbackLanguage}`);
                return await this.getLocalizedContent(contentId, this.fallbackLanguage);
            }
            throw new Error(`Content not available: ${contentId}`);
        }
    }

    async loadNativeTranslation(contentId, language) {
        const url = `/docs/${language}/${contentId}.md`;
        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error(`Translation not found: ${url}`);
        }

        const content = await response.text();
        return this.parseLocalizedContent(content, language);
    }

    parseLocalizedContent(content, language) {
        // Parse front matter for metadata
        const frontMatterRegex = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/;
        const match = content.match(frontMatterRegex);
        
        if (match) {
            const metadata = this.parseFrontMatter(match[1]);
            const body = match[2];
            
            return {
                metadata: {
                    ...metadata,
                    language: language,
                    direction: this.getTextDirection(language),
                    charset: this.getCharacterSet(language)
                },
                content: body,
                lastModified: new Date(metadata.lastModified || Date.now())
            };
        }

        return {
            metadata: { language: language },
            content: content,
            lastModified: new Date()
        };
    }

    getTextDirection(language) {
        const rtlLanguages = ['ar', 'he', 'fa', 'ur'];
        return rtlLanguages.includes(language) ? 'rtl' : 'ltr';
    }

    getCharacterSet(language) {
        const charsetMap = {
            'zh': 'utf-8', // Chinese
            'ja': 'utf-8', // Japanese
            'ko': 'utf-8', // Korean
            'ar': 'utf-8', // Arabic
            'ru': 'utf-8', // Russian
            'default': 'utf-8'
        };
        
        const langCode = language.split('-')[0];
        return charsetMap[langCode] || charsetMap.default;
    }
}
```

### Translation Workflow Management

```javascript
class TranslationWorkflow {
    constructor() {
        this.translationStates = {
            'NOT_STARTED': 'Translation not started',
            'IN_PROGRESS': 'Translation in progress',
            'TRANSLATED': 'Translation complete, pending review',
            'UNDER_REVIEW': 'Under linguistic review',
            'APPROVED': 'Approved and ready for publication',
            'PUBLISHED': 'Published and live',
            'NEEDS_UPDATE': 'Source content updated, translation needs revision'
        };
        
        this.workflowRoles = {
            'TRANSLATOR': 'Professional translator',
            'REVIEWER': 'Linguistic reviewer',
            'SUBJECT_EXPERT': 'Technical subject matter expert',
            'PROJECT_MANAGER': 'Translation project manager'
        };
    }

    async createTranslationProject(sourceContentId, targetLanguages) {
        const project = {
            id: `translation_${Date.now()}`,
            sourceContentId: sourceContentId,
            targetLanguages: targetLanguages,
            createdAt: new Date(),
            status: 'ACTIVE',
            assignments: new Map(),
            timeline: this.calculateTimeline(targetLanguages),
            budget: this.estimateBudget(sourceContentId, targetLanguages)
        };

        // Create assignments for each language
        for (const language of targetLanguages) {
            project.assignments.set(language, {
                translator: null,
                reviewer: null,
                status: 'NOT_STARTED',
                startDate: null,
                expectedCompletion: null,
                actualCompletion: null,
                wordCount: await this.getWordCount(sourceContentId),
                complexity: this.assessComplexity(sourceContentId)
            });
        }

        return project;
    }

    calculateTimeline(targetLanguages) {
        const baseTimePerLanguage = 5; // days
        const reviewTime = 2; // days
        const bufferTime = 1; // days
        
        return {
            estimatedDuration: (baseTimePerLanguage * targetLanguages.length) + reviewTime + bufferTime,
            phases: {
                translation: baseTimePerLanguage * targetLanguages.length,
                review: reviewTime,
                finalization: bufferTime
            }
        };
    }

    assessComplexity(contentId) {
        // Analyze content for translation complexity
        const complexityFactors = {
            technicalTerminology: 0,
            uiElements: 0,
            codeExamples: 0,
            culturalReferences: 0,
            regulatoryContent: 0
        };

        // This would analyze the actual content
        // For now, return a sample assessment
        return {
            overall: 'MEDIUM',
            factors: complexityFactors,
            specialRequirements: [
                'Technical terminology consistency',
                'UI element localization',
                'Code comment translation'
            ]
        };
    }
}
```

## Content Templates and Standards

### Localized Content Template

```yaml
# Front matter template for localized content
---
title: "NC Lock Management User Guide"
language: "es-ES"
version: "1.0.0"
lastModified: "2025-07-31"
originalSource: "en/user/nc-lock-management-guide.md"
translator: "Maria Rodriguez"
reviewer: "Carlos Mendez"
translationDate: "2025-07-31"
reviewDate: "2025-08-01"
status: "APPROVED"
culturalAdaptations:
  - "Date format adapted to DD/MM/YYYY"
  - "Currency symbols localized"
  - "Contact information regionalized"
terminology:
  lockManagement: "gestión de bloqueos"
  nonConformance: "no conformidad"
  recordLocking: "bloqueo de registros"
  conflictResolution: "resolución de conflictos"
notes:
  - "Technical terms maintained consistency with existing Spanish QA documentation"
  - "Screenshots will need Spanish UI localization"
---

# Content begins here in target language
```

### Terminology Management

```javascript
class TerminologyManager {
    constructor() {
        this.glossaries = new Map();
        this.termBases = new Map();
        this.consistencyRules = new Map();
    }

    async loadGlossary(language, domain = 'general') {
        const glossaryKey = `${language}_${domain}`;
        
        if (this.glossaries.has(glossaryKey)) {
            return this.glossaries.get(glossaryKey);
        }

        const glossary = await this.fetchGlossary(language, domain);
        this.glossaries.set(glossaryKey, glossary);
        return glossary;
    }

    async fetchGlossary(language, domain) {
        // Load terminology from various sources
        const sources = [
            `/terminology/${language}/${domain}.json`,
            `/terminology/${language}/technical.json`,
            `/terminology/${language}/ui-elements.json`
        ];

        const glossaryData = {};
        
        for (const source of sources) {
            try {
                const response = await fetch(source);
                if (response.ok) {
                    const data = await response.json();
                    Object.assign(glossaryData, data);
                }
            } catch (error) {
                console.warn(`Could not load glossary from ${source}:`, error);
            }
        }

        return glossaryData;
    }

    validateTerminologyConsistency(content, language, domain = 'general') {
        const glossary = this.glossaries.get(`${language}_${domain}`);
        if (!glossary) return [];

        const inconsistencies = [];
        const terms = Object.keys(glossary);

        for (const term of terms) {
            const preferredTranslation = glossary[term].preferred;
            const alternatives = glossary[term].alternatives || [];
            const deprecated = glossary[term].deprecated || [];

            // Check for use of deprecated terms
            deprecated.forEach(depTerm => {
                if (content.includes(depTerm)) {
                    inconsistencies.push({
                        type: 'DEPRECATED_TERM',
                        found: depTerm,
                        preferred: preferredTranslation,
                        severity: 'HIGH'
                    });
                }
            });

            // Check for inconsistent use of alternatives
            alternatives.forEach(altTerm => {
                if (content.includes(altTerm) && content.includes(preferredTranslation)) {
                    inconsistencies.push({
                        type: 'MIXED_TERMINOLOGY',
                        found: [altTerm, preferredTranslation],
                        recommendation: `Use "${preferredTranslation}" consistently`,
                        severity: 'MEDIUM'
                    });
                }
            });
        }

        return inconsistencies;
    }

    generateTerminologyReport(language, domain = 'general') {
        const glossary = this.glossaries.get(`${language}_${domain}`);
        if (!glossary) return null;

        const report = {
            language: language,
            domain: domain,
            totalTerms: Object.keys(glossary).length,
            categories: {},
            lastUpdated: new Date()
        };

        // Categorize terms
        Object.entries(glossary).forEach(([term, data]) => {
            const category = data.category || 'general';
            if (!report.categories[category]) {
                report.categories[category] = {
                    count: 0,
                    terms: []
                };
            }
            report.categories[category].count++;
            report.categories[category].terms.push({
                source: term,
                translation: data.preferred,
                definition: data.definition,
                context: data.context
            });
        });

        return report;
    }
}
```

### Cultural Adaptation Guidelines

```yaml
# Cultural adaptation considerations by region

es-ES: # Spanish (Spain)
  dateFormat: "DD/MM/YYYY"
  timeFormat: "HH:mm"
  numberFormat: "1.234,56"
  currency: "EUR"
  addressFormat: "Street, Number, Postal Code City"
  phoneFormat: "+34 XXX XXX XXX"
  culturalNotes:
    - "Use formal 'usted' in user documentation"
    - "Business hours typically 9:00-18:00 with lunch break"
    - "Avoid scheduling references during August vacation period"
  
fr-FR: # French (France)
  dateFormat: "DD/MM/YYYY"
  timeFormat: "HH:mm"
  numberFormat: "1 234,56"
  currency: "EUR"
  addressFormat: "Number Street, Postal Code City"
  phoneFormat: "+33 X XX XX XX XX"
  culturalNotes:
    - "Use formal 'vous' form throughout documentation"
    - "Include accent marks and proper capitalization"
    - "Consider French data protection regulations (CNIL)"

de-DE: # German (Germany)
  dateFormat: "DD.MM.YYYY"
  timeFormat: "HH:mm"
  numberFormat: "1.234,56"
  currency: "EUR"
  addressFormat: "Street Number, Postal Code City"
  phoneFormat: "+49 XXX XXXXXXXX"
  culturalNotes:
    - "Use formal 'Sie' form in business contexts"
    - "Compound words should be properly formed"
    - "Consider German data protection laws (GDPR/DSGVO)"

pt-BR: # Portuguese (Brazil)  
  dateFormat: "DD/MM/YYYY"
  timeFormat: "HH:mm"
  numberFormat: "1.234,56"
  currency: "BRL"
  addressFormat: "Street, Number, District, City - State, ZIP"
  phoneFormat: "+55 (XX) XXXXX-XXXX"
  culturalNotes:
    - "Use Brazilian Portuguese spelling and vocabulary"
    - "Include regional business practices"
    - "Consider Brazilian data protection law (LGPD)"

zh-CN: # Simplified Chinese (China)
  dateFormat: "YYYY年MM月DD日"
  timeFormat: "HH:mm"
  numberFormat: "1,234.56"
  currency: "CNY"
  addressFormat: "Province City District Street Number"
  phoneFormat: "+86 XXX XXXX XXXX"
  culturalNotes:
    - "Use simplified characters consistently"
    - "Respect cultural hierarchy in examples"
    - "Consider Chinese internet regulations"

ja-JP: # Japanese (Japan)
  dateFormat: "YYYY年MM月DD日"
  timeFormat: "HH:mm"
  numberFormat: "1,234.56"
  currency: "JPY"
  addressFormat: "Postal Code Prefecture City District Street Number"
  phoneFormat: "+81-XX-XXXX-XXXX"
  culturalNotes:
    - "Use appropriate politeness levels (keigo)"
    - "Consider both business and personal contexts"
    - "Include furigana for difficult kanji when needed"
```

## Quality Assurance and Testing

### Linguistic Quality Assurance

```javascript
class LinguisticQA {
    constructor(language) {
        this.language = language;
        this.qaChecks = new Map();
        this.setupQAChecks();
    }

    setupQAChecks() {
        // Language-specific quality checks
        this.qaChecks.set('terminology_consistency', {
            description: 'Check for consistent use of technical terms',
            severity: 'HIGH',
            automated: true
        });

        this.qaChecks.set('cultural_appropriateness', {
            description: 'Verify cultural adaptation and sensitivity',
            severity: 'MEDIUM',
            automated: false
        });

        this.qaChecks.set('ui_element_translation', {
            description: 'Ensure all UI elements are properly translated',
            severity: 'HIGH',
            automated: true
        });

        this.qaChecks.set('formatting_consistency', {
            description: 'Check date, number, and currency formatting',
            severity: 'MEDIUM',
            automated: true
        });

        this.qaChecks.set('link_functionality', {
            description: 'Verify all links work in localized version',
            severity: 'HIGH',
            automated: true
        });

        this.qaChecks.set('content_completeness', {
            description: 'Ensure no content is missing from translation',
            severity: 'CRITICAL',
            automated: true
        });
    }

    async performQACheck(translatedContent, originalContent) {
        const results = {
            language: this.language,
            timestamp: new Date(),
            overallScore: 0,
            checks: []
        };

        for (const [checkId, checkConfig] of this.qaChecks) {
            const checkResult = await this.runSpecificCheck(
                checkId, 
                checkConfig, 
                translatedContent, 
                originalContent
            );
            results.checks.push(checkResult);
        }

        results.overallScore = this.calculateOverallScore(results.checks);
        return results;
    }

    async runSpecificCheck(checkId, config, translatedContent, originalContent) {
        const result = {
            checkId: checkId,
            description: config.description,
            severity: config.severity,
            status: 'PENDING',
            issues: [],
            score: 0
        };

        try {
            switch (checkId) {
                case 'terminology_consistency':
                    result.issues = await this.checkTerminologyConsistency(translatedContent);
                    break;
                
                case 'ui_element_translation':
                    result.issues = await this.checkUIElementTranslation(translatedContent, originalContent);
                    break;
                
                case 'formatting_consistency':
                    result.issues = await this.checkFormattingConsistency(translatedContent);
                    break;
                
                case 'content_completeness':
                    result.issues = await this.checkContentCompleteness(translatedContent, originalContent);
                    break;
                
                case 'link_functionality':
                    result.issues = await this.checkLinkFunctionality(translatedContent);
                    break;
                
                default:
                    result.status = 'SKIPPED';
                    result.issues.push({ message: 'Manual check required' });
            }

            result.status = result.issues.length === 0 ? 'PASSED' : 'FAILED';
            result.score = this.calculateCheckScore(result.issues, config.severity);

        } catch (error) {
            result.status = 'ERROR';
            result.issues.push({ message: `Check failed: ${error.message}` });
            result.score = 0;
        }

        return result;
    }

    async checkTerminologyConsistency(content) {
        const terminologyManager = new TerminologyManager();
        const glossary = await terminologyManager.loadGlossary(this.language, 'technical');
        
        return terminologyManager.validateTerminologyConsistency(content, this.language, 'technical');
    }

    async checkUIElementTranslation(translatedContent, originalContent) {
        const issues = [];
        
        // Extract UI elements from original content
        const uiElementRegex = /`([^`]+)`/g;
        const originalUIElements = [...originalContent.matchAll(uiElementRegex)].map(match => match[1]);
        
        // Check if UI elements appear untranslated in translated content
        originalUIElements.forEach(element => {
            // Skip technical terms that shouldn't be translated
            const skipList = ['API', 'HTTP', 'JSON', 'XML', 'URL', 'ID'];
            if (skipList.some(term => element.includes(term))) return;
            
            if (translatedContent.includes(element)) {
                issues.push({
                    type: 'UNTRANSLATED_UI_ELEMENT',
                    element: element,
                    message: `UI element "${element}" appears untranslated`
                });
            }
        });

        return issues;
    }

    async checkFormattingConsistency(content) {
        const issues = [];
        const culturalSettings = this.getCulturalSettings(this.language);
        
        // Check date formats
        const dateRegex = /\d{1,2}\/\d{1,2}\/\d{4}/g;
        const dates = content.match(dateRegex) || [];
        
        dates.forEach(date => {
            if (!this.isValidDateFormat(date, culturalSettings.dateFormat)) {
                issues.push({
                    type: 'INCORRECT_DATE_FORMAT',
                    found: date,
                    expected: culturalSettings.dateFormat,
                    message: `Date "${date}" doesn't match expected format ${culturalSettings.dateFormat}`
                });
            }
        });

        // Check number formats
        const numberRegex = /\d{1,3}(?:[,.]?\d{3})*(?:[,.]?\d{2})?/g;
        const numbers = content.match(numberRegex) || [];
        
        // This would include more sophisticated number format checking
        
        return issues;
    }

    calculateOverallScore(checks) {
        if (checks.length === 0) return 0;
        
        const totalScore = checks.reduce((sum, check) => sum + check.score, 0);
        return Math.round(totalScore / checks.length);
    }

    generateQAReport(qaResults) {
        return {
            summary: {
                language: qaResults.language,
                overallScore: qaResults.overallScore,
                status: qaResults.overallScore >= 80 ? 'APPROVED' : 'NEEDS_REVISION',
                timestamp: qaResults.timestamp
            },
            
            detailedResults: qaResults.checks.map(check => ({
                check: check.description,
                status: check.status,
                score: check.score,
                issueCount: check.issues.length,
                criticalIssues: check.issues.filter(i => i.severity === 'CRITICAL').length
            })),
            
            recommendations: this.generateRecommendations(qaResults.checks),
            
            nextSteps: qaResults.overallScore >= 80 ? 
                ['Ready for publication'] : 
                ['Address critical issues', 'Re-run QA checks', 'Consider additional review']
        };
    }
}
```

## Localization Tools and Automation

### Automated Translation Pipeline

```javascript
class TranslationPipeline {
    constructor() {
        this.translationProviders = new Map();
        this.workflowSteps = [];
        this.qualityGates = [];
        this.setupPipeline();
    }

    setupPipeline() {
        this.workflowSteps = [
            { id: 'source_analysis', name: 'Source Content Analysis' },
            { id: 'terminology_prep', name: 'Terminology Preparation' },
            { id: 'machine_translation', name: 'Machine Translation (Initial)' },
            { id: 'human_review', name: 'Human Translation Review' },
            { id: 'linguistic_qa', name: 'Linguistic Quality Assurance' },
            { id: 'cultural_adaptation', name: 'Cultural Adaptation' },
            { id: 'technical_validation', name: 'Technical Validation' },
            { id: 'final_approval', name: 'Final Approval' }
        ];

        this.qualityGates = [
            { after: 'machine_translation', criteria: 'fluency_score >= 70' },
            { after: 'human_review', criteria: 'terminology_consistency >= 90' },
            { after: 'linguistic_qa', criteria: 'overall_qa_score >= 80' },
            { after: 'technical_validation', criteria: 'no_critical_issues' }
        ];
    }

    async processTranslationRequest(sourceContent, targetLanguages, priority = 'NORMAL') {
        const job = {
            id: `job_${Date.now()}`,
            sourceContent: sourceContent,
            targetLanguages: targetLanguages,
            priority: priority,
            status: 'STARTED',
            steps: new Map(),
            results: new Map(),
            createdAt: new Date()
        };

        for (const language of targetLanguages) {
            await this.processLanguage(job, language);
        }

        return job;
    }

    async processLanguage(job, language) {
        console.log(`Starting translation pipeline for ${language}`);
        
        for (const step of this.workflowSteps) {
            try {
                const stepResult = await this.executeStep(step, job, language);
                job.steps.set(`${language}_${step.id}`, stepResult);

                // Check quality gates
                const qualityGate = this.qualityGates.find(qg => qg.after === step.id);
                if (qualityGate) {
                    const gateResult = await this.checkQualityGate(qualityGate, stepResult, language);
                    if (!gateResult.passed) {
                        throw new Error(`Quality gate failed at ${step.id}: ${gateResult.reason}`);
                    }
                }

            } catch (error) {
                console.error(`Step ${step.id} failed for ${language}:`, error);
                job.steps.set(`${language}_${step.id}`, { status: 'FAILED', error: error.message });
                break;
            }
        }
    }

    async executeStep(step, job, language) {
        const stepExecutors = {
            'source_analysis': this.analyzeSourceContent,
            'terminology_prep': this.prepareTerminology,
            'machine_translation': this.performMachineTranslation,
            'human_review': this.requestHumanReview,
            'linguistic_qa': this.performLinguisticQA,
            'cultural_adaptation': this.performCulturalAdaptation,
            'technical_validation': this.performTechnicalValidation,
            'final_approval': this.requestFinalApproval
        };

        const executor = stepExecutors[step.id];
        if (!executor) {
            throw new Error(`No executor found for step: ${step.id}`);
        }

        return await executor.call(this, job.sourceContent, language);
    }

    async performMachineTranslation(sourceContent, targetLanguage) {
        // Integration with translation services (Google Translate, DeepL, etc.)
        const translationResult = {
            translatedContent: '', // Would be actual translation
            confidence: 0.85,
            alternatives: [],
            timestamp: new Date()
        };

        // Simulate translation process
        console.log(`Machine translating to ${targetLanguage}`);
        
        // This would integrate with actual translation APIs
        return {
            status: 'COMPLETED',
            result: translationResult,
            quality: {
                fluency: 78,
                adequacy: 82,
                terminology: 75
            }
        };
    }

    async requestHumanReview(translatedContent, language) {
        // Create human review task
        const reviewTask = {
            id: `review_${Date.now()}`,
            content: translatedContent,
            language: language,
            assignedTo: null,
            status: 'PENDING_ASSIGNMENT',
            dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days
            instructions: [
                'Review machine translation for accuracy',
                'Ensure terminology consistency',
                'Adapt cultural references as needed',
                'Verify technical accuracy'
            ]
        };

        // In a real system, this would integrate with a task management system
        return {
            status: 'PENDING',
            reviewTask: reviewTask
        };
    }
}
```

### Continuous Localization Integration

```yaml
# CI/CD Pipeline for Localization
name: Localization Pipeline

on:
  push:
    paths:
      - 'docs/en/**'
      - 'localization/**'
  schedule:
    - cron: '0 2 * * 1' # Weekly Monday 2 AM

jobs:
  detect-changes:
    runs-on: ubuntu-latest
    outputs:
      changed-files: ${{ steps.changes.outputs.files }}
    steps:
      - uses: actions/checkout@v3
      - name: Detect changed documentation
        id: changes
        run: |
          echo "files=$(git diff --name-only HEAD~1 docs/en/)" >> $GITHUB_OUTPUT

  prepare-translation:
    needs: detect-changes
    runs-on: ubuntu-latest
    if: ${{ needs.detect-changes.outputs.changed-files }}
    steps:
      - uses: actions/checkout@v3
      - name: Extract translatable content
        run: |
          python scripts/extract-translatable-content.py \
            --source-files "${{ needs.detect-changes.outputs.changed-files }}" \
            --output localization/pending/
      
      - name: Update translation memory
        run: |
          python scripts/update-translation-memory.py \
            --source localization/pending/ \
            --tm-database localization/tm.db

  machine-translate:
    needs: prepare-translation
    runs-on: ubuntu-latest
    strategy:
      matrix:
        language: ['es', 'fr', 'de', 'pt', 'it']
    steps:
      - uses: actions/checkout@v3
      - name: Perform machine translation
        env:
          TRANSLATION_API_KEY: ${{ secrets.TRANSLATION_API_KEY }}
        run: |
          python scripts/machine-translate.py \
            --source localization/pending/ \
            --target-language ${{ matrix.language }} \
            --output localization/mt/${{ matrix.language }}/

  quality-check:
    needs: machine-translate
    runs-on: ubuntu-latest
    strategy:
      matrix:
        language: ['es', 'fr', 'de', 'pt', 'it']
    steps:
      - uses: actions/checkout@v3
      - name: Run quality checks
        run: |
          python scripts/qa-check.py \
            --language ${{ matrix.language }} \
            --input localization/mt/${{ matrix.language }}/ \
            --output localization/qa-reports/${{ matrix.language }}.json
      
      - name: Generate QA report
        run: |
          python scripts/generate-qa-report.py \
            --qa-file localization/qa-reports/${{ matrix.language }}.json \
            --output localization/reports/${{ matrix.language }}-qa.html

  create-review-tasks:
    needs: quality-check
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Create human review tasks
        run: |
          python scripts/create-review-tasks.py \
            --qa-reports localization/qa-reports/ \
            --task-system ${{ secrets.TASK_SYSTEM_URL }} \
            --api-key ${{ secrets.TASK_SYSTEM_KEY }}

  notify-translators:
    needs: create-review-tasks
    runs-on: ubuntu-latest
    steps:
      - name: Send notifications
        run: |
          python scripts/notify-translators.py \
            --languages "es,fr,de,pt,it" \
            --email-template templates/review-notification.html \
            --smtp-config ${{ secrets.SMTP_CONFIG }}
```

## Maintenance and Updates

### Content Synchronization

```javascript
class ContentSynchronizer {
    constructor() {
        this.sourceLanguage = 'en';
        this.targetLanguages = ['es', 'fr', 'de', 'pt', 'it'];
        this.syncStrategies = new Map();
        this.setupSyncStrategies();
    }

    setupSyncStrategies() {
        this.syncStrategies.set('IMMEDIATE', {
            description: 'Immediate translation for critical updates',
            triggerConditions: ['security updates', 'critical bug fixes'],
            timeline: '24 hours'
        });

        this.syncStrategies.set('REGULAR', {
            description: 'Regular batch processing',
            triggerConditions: ['content updates', 'feature additions'],
            timeline: '1 week'
        });

        this.syncStrategies.set('SCHEDULED', {
            description: 'Scheduled major updates',
            triggerConditions: ['version releases', 'major revisions'],
            timeline: '1 month'
        });
    }

    async detectContentChanges() {
        const changes = {
            new: [],
            modified: [],
            deleted: [],
            timestamp: new Date()
        };

        // This would integrate with version control to detect changes
        // For example, using Git to compare with last sync point
        
        return changes;
    }

    async synchronizeContent(changes, strategy = 'REGULAR') {
        const syncPlan = {
            strategy: strategy,
            changes: changes,
            targetLanguages: this.targetLanguages,
            estimatedCompletion: this.calculateCompletionTime(changes, strategy),
            tasks: []
        };

        for (const language of this.targetLanguages) {
            const languageTasks = await this.createLanguageTasks(changes, language, strategy);
            syncPlan.tasks.push(...languageTasks);
        }

        return syncPlan;
    }

    async createLanguageTasks(changes, language, strategy) {
        const tasks = [];

        // Handle new content
        for (const newFile of changes.new) {
            tasks.push({
                type: 'TRANSLATE_NEW',
                sourceFile: newFile,
                targetLanguage: language,
                priority: this.getPriority(strategy),
                estimatedEffort: await this.estimateTranslationEffort(newFile, language)
            });
        }

        // Handle modified content
        for (const modifiedFile of changes.modified) {
            const changeType = await this.analyzeModification(modifiedFile);
            tasks.push({
                type: 'UPDATE_TRANSLATION',
                sourceFile: modifiedFile,
                targetLanguage: language,
                changeType: changeType,
                priority: this.getPriority(strategy),
                estimatedEffort: await this.estimateUpdateEffort(modifiedFile, language, changeType)
            });
        }

        return tasks;
    }

    getPriority(strategy) {
        const priorityMap = {
            'IMMEDIATE': 'CRITICAL',
            'REGULAR': 'NORMAL',
            'SCHEDULED': 'LOW'
        };
        return priorityMap[strategy] || 'NORMAL';
    }
}
```

### Performance Monitoring

```javascript
class LocalizationMetrics {
    constructor() {
        this.metrics = new Map();
        this.setupMetrics();
    }

    setupMetrics() {
        this.metrics.set('translation_quality', {
            description: 'Average quality scores by language',
            type: 'gauge',
            labels: ['language', 'content_type']
        });

        this.metrics.set('translation_time', {
            description: 'Time to complete translations',
            type: 'histogram',
            labels: ['language', 'word_count_range']
        });

        this.metrics.set('content_freshness', {
            description: 'Days since content was last updated',
            type: 'gauge',
            labels: ['language', 'document']
        });

        this.metrics.set('user_engagement', {
            description: 'Usage statistics by language',
            type: 'counter',
            labels: ['language', 'document_type']
        });
    }

    async collectMetrics() {
        const metricsData = {
            timestamp: new Date(),
            data: {}
        };

        // Collect translation quality metrics
        metricsData.data.qualityScores = await this.getQualityScores();
        
        // Collect freshness metrics
        metricsData.data.contentFreshness = await this.getContentFreshness();
        
        // Collect user engagement metrics
        metricsData.data.userEngagement = await this.getUserEngagement();

        return metricsData;
    }

    async getQualityScores() {
        const scores = {};
        
        for (const language of this.targetLanguages) {
            const languageScores = await this.calculateLanguageQuality(language);
            scores[language] = languageScores;
        }

        return scores;
    }

    generateLocalizationDashboard(metrics) {
        return {
            overview: {
                totalLanguages: this.targetLanguages.length,
                averageQuality: this.calculateAverageQuality(metrics.data.qualityScores),
                contentCoverage: this.calculateContentCoverage(metrics.data.contentFreshness),
                lastUpdated: metrics.timestamp
            },
            
            languageBreakdown: this.targetLanguages.map(lang => ({
                language: lang,
                quality: metrics.data.qualityScores[lang] || 0,
                freshness: this.getLanguageFreshness(lang, metrics.data.contentFreshness),
                usage: metrics.data.userEngagement[lang] || 0,
                status: this.determineLanguageStatus(lang, metrics)
            })),
            
            alerts: this.generateAlerts(metrics),
            
            recommendations: this.generateRecommendations(metrics)
        };
    }
}
```

This comprehensive localization framework ensures that the NC Lock Management documentation can be effectively adapted for global audiences while maintaining consistency, quality, and usability across all supported languages and cultures.