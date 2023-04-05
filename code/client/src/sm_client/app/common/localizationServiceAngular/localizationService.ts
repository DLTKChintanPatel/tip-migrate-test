// LINT_TAG C8B14A4BB3818817DEF41B9B9D2E7C6D1FEDEC16A8FF05264A3F3332BADBCAA2
'use strict';
import lodash from 'lodash';
import { AngularDataService } from 'src/sm_client/app/common/angularDataService/angularDataService';
import { LocalizationServiceType } from './localizationService.type';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from '../dataservice/angularDataService.service';
import { map } from 'rxjs/operators';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';

const DEFAULT_LANGUAGE = 'en_US';

export class LocalizationService {
    userData: any;
    languageList: any[];
    enabledLanguageInApplication: string;
    selectedLanguage: string;
    lastSelectedLanguage: string;
    lang: any[];
    modifiedLang: any[];
    modifications: any;
    initialized: boolean;
    edited: boolean;
    angularDataService: AngularDataService;
    angularDataService: AngularDataService;

    constructor(private tipShareService: TipSharedService, private options: LocalizationServiceType = {}) {
       
        this.angularDataService = this.tipShareService.angularDataService;
        this.angularDataService = this.tipShareService.angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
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
    }

    cancelChanges() {
        this.setLang(this.lang);
    }

    initialize(force) {
        if (!this.initialized || force) {
            this.initialized = true;
            this.setLang(this.angularDataService.returnLanguage()[0]);
            let loginIdObj = { "loginId": this.userData.loginId };
            return this.angularDataService.getLanguagePreferanceFromDB(loginIdObj)
            .pipe(map(response => response.body))
            .subscribe(result => {
                this.languageList = result.langList;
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
            return Promise.resolve(this.angularDataService.returnLanguage()[0]);
        }
        let langObj = {
            "language": this.selectedLanguage
        };
        return firstValueFrom(this.angularDataService.getLanguagePropertiesOnly(langObj)
            .pipe(map(response => response.body)))
            .then(resultLang => {
            return resultLang[0];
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
        // this.applyChanges();
    }

    updateEnabledLanguage(changes) {
        if (this.enabledLanguageInApplication == this.selectedLanguage) {
            this.angularDataService.updateLanguage(changes);
        }
    }

    saveChanges() {
        let changes = this.getAllChanges();
        let params = {
            "language": this.selectedLanguage,
            "changes":  changes
        };
        return firstValueFrom(this.angularDataService.saveCustomLanguageProperties(params)
            .pipe(map(response => response.body)))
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
