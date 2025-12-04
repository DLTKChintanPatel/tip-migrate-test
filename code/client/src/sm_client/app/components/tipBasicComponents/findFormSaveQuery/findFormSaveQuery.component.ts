import { Component, EventEmitter, Input, OnInit, Output, ViewChild, ElementRef } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import * as lodash from 'lodash';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import BaseComponentController from '../../baseComponent.controller';

@Component({
  selector: 'tip-find-form-save-query',
  templateUrl: './findFormSaveQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ]
})

export class FindFormSaveQueryComponent extends BaseComponentController implements OnInit {

	@Input() lang: any;
    @Input() findFormName: string;
    @Input()  queryObjectVarName: any;
    @Output() onOkClicked= new EventEmitter<any[]>();
    @Output() OnSaveQueryChange = new EventEmitter<any[]>();
    multiSelect: boolean = false;
    findFormData: FindFormDataType;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    @ViewChild('saveQueryElement', { static: false }) saveQueryElement: ElementRef;
    @ViewChild('warnElement', { static: false }) warnPromptElement: ElementRef;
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

	constructor(angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService, router: Router) {

        super('savequery', angularDataService, null, null, null, router);
		this.findFormData = {};
        this.angularDataService = angularDataService;
        this.userData = angularDataService.getUser().getUserData();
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
        this.userData = this.angularDataService.getUser().getUserData();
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
        this.angularDataService.getGridLayoutConfigList(this.angularDataService.getUser(), this.findFormName, "findFormSaveQuery").then((data: any) => {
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
       
        this.closeModal(this.saveQueryElement.nativeElement);
        this.closeModal(this.savePromptElement.nativeElement);
        for (let config in this.savedQueries) {
            if (this.savedQueries[config].configName === this.configName) {
                if (!confirm) {
                     this.warningMessage = this.lang.CONFIG_OVERWRITE_WARN;
                    // angular.element('#' + this.findFormName + 'SavePrompt').modal('show');
                     this.openModal(this.savePromptElement.nativeElement);
                    return;
                } else {
                    if (!this.canEdit) {
                        this.warningMessage = this.lang.CAN_NOT_CHANGE_WARN;
                        // angular.element('#' + this.findFormName + 'Warn').modal('show');
                        this.openModal(this.warnPromptElement.nativeElement);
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
            this.openModal(this.warnPromptElement.nativeElement);
            return;
        }
        //Save the settings in database
        this.angularDataService.updateGridLayoutConfig(this.angularDataService.getUser() ? this.angularDataService.getUser() : this.angularDataService.getUser(), this.findFormName,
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
        this.openModal(this.saveQueryElement.nativeElement);
    }

    closeModal(element) {
        ($(element) as any).modal('hide');
    }

    closeWarnModal() {
        this.closeModal(this.warnPromptElement.nativeElement);
    }

    closeDeleteModal() {
        this.closeModal(this.deletePromptElement.nativeElement);
    }

    closeSaveQueryModal() {
        this.closeModal(this.saveQueryElement.nativeElement);
    }

    closeSaveModal() {
        this.closeModal(this.savePromptElement.nativeElement);
    }

    openModal(element) {
        ($(element) as any).modal('show');
    }

    deleteSavedQuery(confirm) {
        this.closeModal(this.deletePromptElement.nativeElement);
        if (!confirm &&  this.savedQueries.length > 0) {
            this.warningMessage = this.lang.DELETE_SAVED_QUERY;
            this.warningMessage = this.warningMessage.replace("%1%", this.currentSelectedQuery.configName);
            this.openModal(this.deletePromptElement.nativeElement)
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
}// Missing CommonModule export
