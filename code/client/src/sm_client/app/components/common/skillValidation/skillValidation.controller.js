// LINT_TAG A3C49F4AA13681A2777A2057574D200B37071E19D6B852D95AB6298BBB4250AF
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridGetRowIndexByKey } from '../../grid/grid.controller';
import lodash from 'lodash';

var parentScope = {};
var lookupParams = {};
var lrmc;

class SkillValidationController {
    constructor ($stateParams, $state, $q, $scope, $timeout, dataService) {
        this.name = 'skillValidation';
        this.dataService = dataService;
        this.scope = $scope;
        this.$timeout = $timeout;

        this.skillValidationGridContainer = 'skillValidationGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        lrmc = this;

        $(document).ready(() => {
            $("#supervisorOverride").keyup((event) => {
                let currentlyFocusedId = document.activeElement.id;
                if (event.keyCode == 13) {
                    lrmc.carriageReturnPressed(currentlyFocusedId);
                } else if (event.keyCode == 9) {
                    lrmc.tabPressed(currentlyFocusedId);
                }
            });
        });
    }

    initialize() {
        this.skillValidationGridConfig = this.getSkillValidationListGridConfig();
        this.skillValidationGridData = [];
        this.resultsAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "G",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        parentScope.setupAttachBars(this.resultsAttachSettings);
        this.overrideComments = null;
        this.supervisorPassword = "";
        this.supervisorLoginId = this.userData.supervisor;
        this.errorMessageShow = false;
        this.supervisorAuthenticateSuccess = false;
        this.resultsAttachSettings.isViewOnly = true;
        this.resultsAttachSettings.attachmentGrp = 0;
        this.screenIsViewOnly = lookupParams.screenIsViewOnly;
        // TWJ-5314 - Disable skill override function if user is samlUser and suppressSSOApproval param is true
        this.disableSupervisorOverride = (this.userData.samlUser === true && this.userData.setupObj.suppressSsoApproval == 'T');
        this.checkSkill();
    }

    getSkillValidationListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getSkillValListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['bindingOptions'] =  {
            "dataSource": 'vm.results'
        };
        gridConfig['height'] = 320;
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady');
            // superOnContentReady(e);
            // getGridInstance( this.skillValidationGridContainer ).option( 'selection.mode', 'single' );
            // var dataGrid = getGridInstance(this.skillValidationGridContainer);
            // var keys = dataGrid.getSelectedRowKeys();
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
        };
        return gridConfig;
    }

    getSkillValListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'skillLevel',
                "caption":   lang.SKILL_LEVEL
            },
            {
                "alignment": 'center',
                "dataField": 'skillDesc',
                "caption":   lang.SKILL_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'skillCurrent',
                "caption":   lang.SKILL_CURRENT
            },
            {
                "alignment": 'center',
                "dataField": 'hasSkillObtained',
                "caption":   lang.OBTAINED
            },
            {
                "alignment": 'center',
                "dataField": 'hasSkillExpired',
                "caption":   lang.EXPIRED
            },
            {
                "alignment": 'center',
                "dataField": 'dateExpired',
                "dataType":  'date',
                "caption":   lang.DATE_EXPIRED
            }
        ];
        return columns;
    }

    skillLevelValidationCancel() {
        parentScope.skillValidationDone(false);
    }

    openSupervisorOverrideModal() {
        if (this.userData.samlUser != true) {
            angular.element("#supervisorOverride").modal("show");
            $("#loginIdInput").trigger("focus");
            if (!this.isNullOrEmptyString(this.supervisorLoginId)) {
                $("#loginIdInput").select();
            }
        } else if (this.userData.samlUser === true) {
            // SAML USER
            console.log("Open SSO Login");
            window.localStorage.setItem('modLinkFrom', lookupParams.modLinkFrom);
            window.localStorage.setItem('modLinkPk', lookupParams.valueSn);
            window.localStorage.setItem('supervisorLoginId', this.userData.supervisor);
            window.localStorage.setItem('overriddenFor', this.userData.loginId);
            window.localStorage.setItem('businessUnit', this.userData.businessUnit);
            window.localStorage.setItem('validateSuperviseOverride', false);
            if (lookupParams && lookupParams.modLinkFrom == 'RI_RESULT') {
                window.localStorage.setItem('moduleName', 'RI_SUPERVISOR_OVERRIDE');
            } else if (lookupParams && lookupParams.modLinkFrom == 'IP_RESULT') {
                window.localStorage.setItem('moduleName', 'IP_SUPERVISOR_OVERRIDE');
            } else if (lookupParams && lookupParams.modLinkFrom == 'GT_CAL_RESULT') {
                window.localStorage.setItem('moduleName', 'GT_SUPERVISOR_OVERRIDE');
            }
            window.open("../saml/login", '_blank');
            $('#newuserDetectMessage').modal('show');
        }
    }

    checkSkill() {
        this.skillValidationGridData = [];
        let params = {
            "value":        lookupParams.value,
            "valueSn":      lookupParams.valueSn,
            "valueType":    lookupParams.valueType,
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getSkillLevelValidation(params).then(data =>{
            if (data.data.message) {
                this.warningMessage = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
            } else {
                this.skillValidationGridData = data.data.skillList;
                let lacksSkill = false;
                for (let skill of this.skillValidationGridData) {
                    if (skill.skillCurrent == 'No') {
                        lacksSkill = true;
                        break;
                    }
                }
                if (lacksSkill) {
                    if (this.userData.samlUser === true) {
                        this.skillLevelOverrideListData = [];
                        // SAML USER - check skill already override for current user
                        let params = {
                            "modLinkFrom":   lookupParams.modLinkFrom,
                            "modLinkPk":     lookupParams.valueSn,
                            "overriddenFor": this.userData.loginId,
                            "businessUnit":  this.userData.businessUnit,
                        };
                        this.dataService.checkSkillOverride(params).then(data => {
                            if (data.data.message) {
                                self.warningMessage = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                                angular.element("#warningMessageSkillValidation").modal("show");
                            } else {
                                this.skillLevelOverrideListData = data.data.gSkillLevelOverrideList;
                                if (this.skillLevelOverrideListData && this.skillLevelOverrideListData.length > 0) {
                                    console.log("hasbeenOverriden");
                                    let overrideCommentsText;
                                    let params1 = {
                                        "moduleType":   lookupParams.module,
                                        "rStatus":      "A",
                                        "mtsn":         this.skillLevelOverrideListData[0].overrideMtsn,
                                        "businessUnit": this.skillLevelOverrideListData[0].businessUnit
                                    };
                                    this.dataService.getMemoText(params1).then(data => {
                                        overrideCommentsText = data.data.text;
                                    });
                                    this.$timeout(() => {
                                        parentScope.skillValidationDone(true, overrideCommentsText, this.skillLevelOverrideListData[0].overrideAttachmentGrp, this.skillLevelOverrideListData[0].whoApproved);
                                    }, 300);
                                } else {
                                    console.log("Open skillLevelModal for SAML User");
                                    angular.element("#skillLevelModal").modal("show");
                                }
                            }
                        });
                    } else {
                        angular.element("#skillLevelModal").modal("show");
                    }
                } else {
                    parentScope.skillValidationDone(true);
                    angular.element("#skillLevelModal").modal("hide");
                }
            }
        });
    }

    validateSupervisor() {
        if (this.supervisorLoginId && this.supervisorPassword) {
            let params = {
                "loginId":                   this.supervisorLoginId,
                "password":                  this.supervisorPassword,
                "validateSuperviseOverride": true
            };
            this.dataService.supervisorAuthenticate(params).then(data => {
                if (data.data.message == "INVALID_LOGIN_PASS") {
                    this.authenticateWarningMessage = this.vari[0].INVALID_LOGIN_FOR_OVERRIDE;
                    this.errorMessageShow = true;
                } else if (data.data.message == "CONTACT_SYSTEM_ADMIN") {
                    this.authenticateWarningMessage = this.vari[0].CONTACT_SYSTEM_ADMIN;
                    this.errorMessageShow = true;
                } else if (data.data.message) {
                    this.authenticateWarningMessage = this.getVariMessage(data.data.message);
                    this.errorMessageShow = true;
                } else {
                    this.errorMessageShow = false;
                    this.supervisorAuthenticateSuccess = true;
                    this.resultsAttachSettings.isViewOnly = false;
                }
            });
        } else {
            this.authenticateWarningMessage = this.vari[0].INVALID_LOGIN_PASS;
            this.errorMessageShow = true;
            $("#loginIdInput").trigger("focus");
            if (!this.isNullOrEmptyString(this.supervisorLoginId)) {
                $("#loginIdInput").select();
            }
        }
    }

    getVariMessage(keyFori18nTranslation) {
        /** Trim the key first and then
         * if it exists in property file return value  else return key
         **/
        let translatedi18nPropertyValue = "";
        if (keyFori18nTranslation) {
            translatedi18nPropertyValue = keyFori18nTranslation.trim();
            if (this.vari[0][translatedi18nPropertyValue]) {
                translatedi18nPropertyValue = this.vari[0][translatedi18nPropertyValue];
            }
        }
        return translatedi18nPropertyValue;
    }

    performOverride() {
        if (this.overrideComments) {
            parentScope.skillValidationDone(true, this.overrideComments, this.resultsAttachSettings.attachmentGrp, this.supervisorLoginId);
            angular.element("#supervisorOverride").modal("hide");
            this.warningMessage = this.vari[0].AUTHENTICATION_SUCCESSFUL;
            angular.element('#warningMessageSkillValidation').modal('show');
        } else {
            this.drawRedBorder = true;
            this.authenticateWarningMessage = this.vari[0].SUPPERVISOR_COMMENT_WARNING;
            this.errorMessageShow = true;
        }
    }

    carriageReturnPressed(id) {
        switch (id) {
            case "loginIdInput":
                $("#passwordInput").trigger("focus");
                break;
            case "passwordInput":
            case "authenticateSupervisor":
                this.validateSupervisor();
                break;
            default:
                $("#loginIdInput").trigger("focus");
                break;
        }
    }

    tabPressed(id) {
        switch (id) {
            case "passwordInput":
                break;
            case "authenticateSupervisor":
                this.validateSupervisor();
                break;
            default:
                break;
        }
    }

    isNullOrEmptyString(field) {
        return field == null || field == "";
    }
}

export function checkSkillValidation(pageScope, params) {
    parentScope = pageScope;
    if (params) {
        lookupParams = params;
    } else {
        lookupParams = {};
    }
    lrmc.initialize();
}

export default SkillValidationController;
