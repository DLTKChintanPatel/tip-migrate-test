import { Component, EventEmitter, Input, OnInit, Output, ViewChild, AfterViewInit, ElementRef } from '@angular/core';
import DataService from '../../../common/dataservice/dataService';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { AngularDataService } from '../../../common/dataservice/angularDataService.service';
import lodash from 'lodash';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import BaseComponentController from '../../baseComponent.controller';

@Component({
  selector: 'tip-find-form-save-query',
  templateUrl: './findFormSaveQuery.html'
})

export class FindFormSaveQueryComponent extends BaseComponentController implements OnInit {

	@Input() lang: any;
    @Input() findFormName: string;
    @Input()  queryObjectVarName: any;
    @Output() onOkClicked= new EventEmitter<any[]>();
    @Output() OnSaveQueryChange = new EventEmitter<any[]>();
    multiSelect: boolean = false;
    findFormData: FindFormDataType;
    dataService: DataService;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    @ViewChild('findFormElement1', { static: false }) findFormElement: ElementRef;
    @ViewChild('warnElement', { static: false }) warnElement: ElementRef;
    @ViewChild('savePromptElement', { static: false }) savePromptElement: ElementRef;
    @ViewChild('deletePromptElement', { static: false }) deletePromptElement: ElementRef;

    configName: string;
    isPublic: boolean;
    canEdit: boolean;
    queryInfos: any;
    securityGroups: any[];
    settingPkToQueryMap: any;
    currentSelectedQuery: any;
    savedQueries: any;
    selectedQuery: SelectedQuery;
    hasSecGroups: boolean;
    warningMessage: string;

	constructor(dataService: DataService, messageDialogBoxService: MessageDialogBoxService, angularDataService: AngularDataService) {

        super('savequery', dataService, null, null, null);
		this.findFormData = {}
        this.dataService = dataService;
        this.userData = dataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = angularDataService;
	}

    ngOnInit(): void {
        this.initializeFindFormSaveQuery();
    }

    initiateSaveQueryFields() {
        this.configName = "";
        this.canEdit = false;
        this.isPublic = false; //default value may need to be changed
        this.userData = this.dataService.getUser().getUserData();
        this.queryInfos = [];
        this.securityGroups = [];
        this.settingPkToQueryMap = {};
        this.currentSelectedQuery = {};
        this.savedQueries = [];
        for (let i = 0; i < this.userData.securityGroups.length; i++) {
            let element = {
                "group":   this.userData.securityGroups[i],
                "enabled": false
            };
            this.securityGroups.push(element);
        }
        const params = {
            "loginId":       this.userData.loginId,
            "moduleId":     'WEB',
            "screenName":   this.findFormName,
            "businessUnit": this.userData.businessUnit,
            "whereFrom":    "findFormSaveQuery"
        };
        this.angularDataService.getGridLayoutConfigList(params).subscribe((data: any) => {
            if (data) {
                //Create a configuration list to display in dropdown list
                for (let i = 0; i < data.length; i++) {
                    this.savedQueries.push({ "gUserSettingPk": data[i].gUserSettingsPk, "configName": data[i].configName });
                    this.settingPkToQueryMap[data[i].gUserSettingsPk] = data[i];
                }
                this.queryInfos = data;
                let allowedSecurityGroups = this.queryInfos.securityGroups;
                this.hasSecGroups = this.userData.securityGroups.length > 0;
                if (allowedSecurityGroups && allowedSecurityGroups.length > 0) {
                    for (let i = 0; i < this.securityGroups.length; i++) {
                        if (allowedSecurityGroups.includes(this.securityGroups[i].group)) {
                            this.securityGroups[i].enabled = true;
                        } else {
                            this.securityGroups[i].enabled = false;
                        }
                    }
                }
            }
        });
    }

    initializeFindFormSaveQuery () {
            this.initiateSaveQueryFields();
    }
    

    savedQueryChanged() {
        if (!isNullOrEmpty(this.selectedQuery)) {
            let selectedQuery = this.savedQueries.find(x => {
                return x.configName == this.selectedQuery.configName;
            });
            this.currentSelectedQuery = lodash.cloneDeep(selectedQuery);
            let queryRecord = this.settingPkToQueryMap[this.currentSelectedQuery.gUserSettingPk];
            this.configName = queryRecord.configName;
            this.isPublic = queryRecord.isPublc;
            this.OnSaveQueryChange.emit(JSON.parse(queryRecord.ldata));
        }
        else {
            this.configName = "";
            this.currentSelectedQuery = {};
            this.selectedQuery = {};
            this.canEdit = false;
            this.isPublic = false;
            this.OnSaveQueryChange.emit();
        }
    }

    saveQueryModalClickOk(confirm) {
       
        this.closeModal('saveQueryModal');
        this.closeModal('saveAlertModal');
        for (let config in this.savedQueries) {
            if (this.savedQueries[config].configName === this.configName) {
                if (!confirm) {
                     this.warningMessage = this.lang.CONFIG_OVERWRITE_WARN;
                    // angular.element('#' + this.findFormName + 'SavePrompt').modal('show');
                     this.openModal('saveAlertModal');
                    return;
                } else {
                    if (!this.canEdit) {
                        this.warningMessage = this.lang.CAN_NOT_CHANGE_WARN;
                        // angular.element('#' + this.findFormName + 'Warn').modal('show');
                        this.openModal('generalWarningModal');
                        return;
                    }
                }
            }
        }

         let lData = this.queryObjectVarName ;
        //Create list of security group in which grid config is set as public
        let securityGroups = [];
        for (let element in this.securityGroups) {
            if (this.securityGroups[element].enabled) {
                securityGroups.push(this.securityGroups[element].group);
            }
        }
        if (this.isPublic && securityGroups.length == 0) {
            this.warningMessage = this.lang.SELECT_SECURITY_GROUP;
            this.openModal("generalWarningModal");
            return;
        }
        //Save the settings in database
        this.angularDataService.updateGridLayoutConfig(this.dataService.getUser() ? this.dataService.getUser() : this.dataService.getUser(), this.findFormName,
            this.currentSelectedQuery.gUserSettingPk, this.configName, lData, this.isPublic, securityGroups, "findFormSaveQuery").subscribe(result => {
            if (!result.message && result.success) {
                let newConfig = {
                    "configName":      this.configName,
                    "gUserSettingsPk": result.gUserSettingsPk,
                    "isPublic":        this.isPublic,
                    "ldata":           lData,
                    "canEdit":         this.canEdit,
                    "securityGroups":  securityGroups
                };
                //Update the map with changed configuration
                delete this.settingPkToQueryMap[result.gUserSettingsPk];
                let element = {
                    "gUserSettingPk": result.gUserSettingsPk,
                    "configName":     newConfig.configName
                };
                this.currentSelectedQuery = lodash.cloneDeep(element);
                this.selectedQuery = lodash.cloneDeep(element);
                
                //If created config is new then add it in dropdown selection list
                let found = false;
                for (let elem in this.savedQueries) {
                    if (this.savedQueries[elem].gUserSettingPk === this.currentSelectedQuery.gUserSettingPk) {
                        found = true;
                    }
                }
                if (!found) {
                    this.savedQueries.push(element);
                    //Set current config as active in select box
                    this.selectedQuery = lodash.cloneDeep(element);
                }
            }
        });
    }

    saveClicked() {
        this.canEdit = isNullOrEmpty(this.configName) ? false : true;
        ($(this.findFormElement.nativeElement) as any).modal('show');
    }

    closeModal(modalName?: string) {
        switch(modalName) 
        {
            case 'saveQueryModal':
              ($(this.findFormElement.nativeElement) as any).modal('hide');
               break;
            case 'generalWarningModal':
                ($(this.warnElement.nativeElement) as any).modal('hide');
                break;
            case 'saveAlertModal':
                ($(this.savePromptElement.nativeElement) as any).modal('hide');
                break;
            case 'deleteAlertModal':
                ($(this.deletePromptElement.nativeElement) as any).modal('hide');
                break;
        }
    }

    openModal(modalName?: string) {
        switch(modalName) 
        {
            case 'saveQueryModal':
              ($(this.findFormElement.nativeElement) as any).modal('show');
               break;
            case 'generalWarningModal':
                ($(this.warnElement.nativeElement) as any).modal('show');
                break;
            case 'saveAlertModal':
                ($(this.savePromptElement.nativeElement) as any).modal('show');
                break;
            case 'deleteAlertModal':
                ($(this.deletePromptElement.nativeElement) as any).modal('show');
                break;
        }
    }

    deleteSavedQuery(confirm) {
        this.closeModal('deleteAlertModal');
        if (!confirm &&  this.savedQueries.length > 0) {
            this.warningMessage = this.lang.DELETE_SAVED_QUERY;
            this.warningMessage = this.warningMessage.replace("%1%", this.currentSelectedQuery.configName);
            this.openModal('deleteAlertModal')
            return;
        }
        if (this.currentSelectedQuery.gUserSettingPk) {
            const params = {
                "gUserSettingsPk": this.currentSelectedQuery.gUserSettingPk
            };
            this.angularDataService.deleteGridLayoutCofig(params).subscribe(result => {
                if (!result.message) {
                    let self = this;
                    this.savedQueries = this.savedQueries.filter(function (el) {
                        return el.gUserSettingPk !== self.currentSelectedQuery.gUserSettingPk;
                    });
                    delete this.settingPkToQueryMap[this.currentSelectedQuery.gUserSettingPk];
                    this.currentSelectedQuery = {};
                    this.selectedQuery = {};
                    this.configName = "";
                    this.isPublic = false;
                    this.canEdit = false;
                    this.OnSaveQueryChange.emit();
                }
            });
        }
    }

     clearSavedQuery() {
            this.selectedQuery = {};
            this.currentSelectedQuery = {};
            this.configName = "";
            this.isPublic = false;
            this.canEdit = false;
    }
}

type FindFormDataType = {
    findFormValue?: string;
}

type SelectedQuery = {
    configName?: string,
    gUserSettingPk?: number
}