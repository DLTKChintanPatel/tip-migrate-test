// LINT_TAG 88475781CBECB57BA8709D40F0C676CC0A77BBC68C80F9311C78883BE60F290
'use strict';
import $log from 'hlog';
import ComponentController from './../../components.controller';

var parentScope = {};
var findFormSaveQueryScope;

class FindFormSaveQueryController extends ComponentController {
    constructor ( $stateParams, $state, $q, $scope, dataService, $timeout ) {
        super('findFormSaveQuery', dataService, $state, $q, $scope);
        this.dataService = dataService;
        this.timeout = $timeout;
        this.scope = $scope;
        this.vari = this.dataService.returnLanguage();
        findFormSaveQueryScope = this;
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
        this.dataService.getGridLayoutConfigList(this.getUser(), this.findformname, "findFormSaveQuery").then(data => {
            if (data) {
                //Create a configuration list to display in dropdown list
                for (var i = 0; i < data.length; i++) {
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

    savedQueryChanged() {
        if (this.selectedQuery) {
            let selectedQuery = this.savedQueries.find(x => {
                return x.configName == this.selectedQuery.configName;
            });
            this.currentSelectedQuery = angular.copy(selectedQuery);
            let queryRecord = this.settingPkToQueryMap[this.currentSelectedQuery.gUserSettingPk];
            this.configName = queryRecord.configName;
            this.isPublic = queryRecord.isPublc;
            parentScope[this.queryObjectVarName] = JSON.parse(queryRecord.ldata);
        }
    }

    saveQueryModalClickOk(confirm) {
        angular.element('#' + this.findformname + '').modal('hide');
        angular.element('#' + this.findformname + 'SavePrompt').modal('hide');
        for (let config in this.savedQueries) {
            if (this.savedQueries[config].configName === this.configName) {
                if (!confirm) {
                    this.warningMessage = this.lang.CONFIG_OVERWRITE_WARN;
                    angular.element('#' + this.findformname + 'SavePrompt').modal('show');
                    return;
                } else {
                    if (!this.canEdit) {
                        this.warningMessage = this.lang.CAN_NOT_CHANGE_WARN;
                        angular.element('#' + this.findformname + 'Warn').modal('show');
                        return;
                    }
                }
            }
        }

        let lData = parentScope[this.queryObjectVarName];
        //Create list of security group in which grid config is set as public
        let securityGroups = [];
        for (var element in this.securityGroups) {
            if (this.securityGroups[element].enabled) {
                securityGroups.push(this.securityGroups[element].group);
            }
        }
        if (this.isPublic && securityGroups.length == 0) {
            this.warningMessage = this.lang.SELECT_SECURITY_GROUP;
            angular.element('#' + this.findformname + 'Warn').modal('show');
            return;
        }
        //Save the settings in database
        this.dataService.updateGridLayoutCofig(this.getUser(), this.findformname, this.currentSelectedQuery.gUserSettingPk, this.configName, lData, this.isPublic, securityGroups, "findFormSaveQuery").then(result => {
            if (!result.data.message && result.data.success) {
                let newConfig = {
                    "configName":      this.configName,
                    "gUserSettingsPk": result.data.gUserSettingsPk,
                    "isPublic":        this.isPublic,
                    "ldata":           lData,
                    "canEdit":         this.canEdit,
                    "securityGroups":  securityGroups
                };
                //Update the map with changed configuration
                delete this.settingPkToQueryMap[result.data.gUserSettingsPk];
                let element = {
                    "gUserSettingPk": result.data.gUserSettingsPk,
                    "configName":     newConfig.configName
                };
                this.currentSelectedQuery = angular.copy(element);
                this.selectedQuery = element;

                //If created config is new then add it in dropdown selection list
                let found = false;
                for (var elem in this.savedQueries) {
                    if (this.savedQueries[elem].gUserSettingPk === this.currentSelectedQuery.gUserSettingPk) {
                        found = true;
                    }
                }
                if (!found) {
                    this.savedQueries.push(element);
                    //Set current config as active in select box
                    this.selectedQuery = element;
                }
            }
        });
    }

    saveClicked() {
        this.canEdit = this.isNullOrEmpty(this.configName) ? false : true;
        angular.element('#' + this.findformname + '').modal('show');
    }

    closeModal(modalName) {
        angular.element('#' + modalName).modal('hide');
    }

    deleteSavedQuery(confirm) {
        angular.element('#' + this.findformname + 'DeletePrompt').modal('hide');
        if (!confirm &&  this.savedQueries.length > 0) {
            this.warningMessage = this.vari[0].DELETE_SAVED_QUERY;
            this.warningMessage = this.warningMessage.replace("%1%", this.currentSelectedQuery.configName);
            angular.element('#' + this.findformname + 'DeletePrompt').modal('show');
            return;
        }
        if (this.currentSelectedQuery.gUserSettingPk) {
            this.dataService.deleteGridLayoutCofig(this.currentSelectedQuery.gUserSettingPk).then(result => {
                if (!result.data.message) {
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
                    parentScope[this.queryObjectVarName] = {};
                }
            });
        }
    }
}

export function initializeFindFormSaveQuery ( pageScope, queryObjetVarName ) {
    $log.info( "find form save query" );
    parentScope = pageScope;
    if (findFormSaveQueryScope) {
        //setting the parent query param object variable name
        findFormSaveQueryScope.queryObjectVarName = queryObjetVarName;
        findFormSaveQueryScope.initiateSaveQueryFields();
    }
}

export function clearSavedQuery() {
    if (findFormSaveQueryScope) {
        findFormSaveQueryScope.selectedQuery = {};
        findFormSaveQueryScope.currentSelectedQuery = {};
    }
}

export default FindFormSaveQueryController;
