// LINT_TAG 1FB49FB5C1DC0206C7C03115B46CCE07843EF1B59C0DB82E5D79D93A4899DF0C
'use strict';
import lodash from 'lodash';

const DEFAULT_LANGUAGE = 'en_US';

class LocalizationService {
    constructor(dataService, $timeout, {
        labelEditEnabled,
        onLabelChanged,
        exceptionOccurred,
        selectingNewLanguage,
        onNewLangSelected
    } = {}) {
        this.dataService = dataService;
        this.$timeout = $timeout;
        this.userData = this.dataService.getUser().getUserData();
        this.options = {
            labelEditEnabled,
            onLabelChanged,
            exceptionOccurred,
            selectingNewLanguage,
            onNewLangSelected
        };
        this.languageList = [];
        this.enabledLanguageInApplication = DEFAULT_LANGUAGE;
        this.selectedLanguage = DEFAULT_LANGUAGE;
        this.lastSelectedLanguage = DEFAULT_LANGUAGE;
        this.lang = [];
        this.modifiedLang = [];
        this.modifications = {};
        this.initialized = false;
        this.edited = false;
    }

    getAllChanges() {
        let changes = [];
        for (let key in this.modifications) {
            let label = lodash.trim(this.modifiedLang[key]);
            if (label && label != lodash.trim(this.lang[key])) {
                changes.push({ key, label });
            }
        }
        return changes;
    }

    setLang(lang) {
        this.lang = lang;
        this.modifiedLang = lodash.cloneDeep(lang);
        this.modifications = {};
        this.edited = false;
        this.newLangSelected();
        this.applyChanges();
    }

    applyChanges() {
        this.$timeout(() => {}, 0);
    }

    cancelChanges() {
        this.setLang(this.lang);
    }

    initialize(force) {
        if (!this.initialized || force) {
            this.initialized = true;
            this.setLang(this.dataService.returnLanguage()[0]);
            let loginIdObj = { "loginId": this.userData.loginId };
            return this.dataService.getLanguagePreferanceFromDB(loginIdObj).then(result => {
                this.languageList = result.data.langList;
                for (let i = 0; i < result.data.langList.length; i++) {
                    if (result.data.langList[i].isEnabled == true) {
                        this.selectedLanguage = result.data.langList[i].langLocale;
                    }
                }
                this.languageList.forEach(language => {
                    if (language.isEnabled == true) {
                        this.enabledLanguageInApplication = language.langLocale;
                        this.selectedLanguage = language.langLocale;
                        this.languageSelected();
                    }
                });
            });
        }
    }

    getLanguageProperties() {
        if (this.selectedLanguage == this.enabledLanguageInApplication)  {
            return Promise.resolve(this.dataService.returnLanguage()[0]);
        }
        let langObj = {
            "language": this.selectedLanguage
        };
        return this.dataService.getLanguagePropertiesOnly(langObj).then(resultLang => {
            return resultLang.data[0];
        });
    }

    exceptionOccurred(message) {
        if (this.options.exceptionOccurred) {
            this.options.exceptionOccurred(message);
        } else {
            console.log(message);
        }
    }

    setOptions(options) {
        lodash.merge(this.options, options);
    }

    selectingNewLanguage() {
        if (!this.options.selectingNewLanguage || this.options.selectingNewLanguage()) {
            this.languageSelected();
        } else {
            this.selectedLanguage = this.lastSelectedLanguage;
        }
    }

    languageSelected() {
        this.lastSelectedLanguage = this.selectedLanguage;
        this.getLanguageProperties()
            .then(lang => this.setLang(lang));
    }

    newLangSelected() {
        if (this.options.onNewLangSelected) {
            this.options.onNewLangSelected();
        }
    }

    modifyingLabel(key) {
        this.modifications[key] = 1;
        this.edited = true;
        if (this.options.onLabelChanged) {
            this.options.onLabelChanged();
        }
    }

    labelModificationCompleted(key, label) {
        if (!label || label == lodash.trim(this.lang[key])) {
            this.modifiedLang[key] = this.lang[key];
            delete this.modifications[key];
        } else {
            this.modifiedLang[key] = label;
        }
        this.applyChanges();
    }

    updateEnabledLanguage(changes) {
        if (this.enabledLanguageInApplication == this.selectedLanguage) {
            this.dataService.updateLanguage(changes);
        }
    }

    saveChanges() {
        let changes = this.getAllChanges();
        let params = {
            "language": this.selectedLanguage,
            "changes":  changes
        };
        return this.dataService.saveCustomLanguageProperties(params)
            .then(result => result.data)
            .then(data => {
                if (data.message) {
                    this.exceptionOccurred(data.message);
                    return false;
                } else {
                    this.updateEnabledLanguage(changes);
                    this.setLang(this.modifiedLang);
                    return true;
                }
            });
    }
}

export default LocalizationService;