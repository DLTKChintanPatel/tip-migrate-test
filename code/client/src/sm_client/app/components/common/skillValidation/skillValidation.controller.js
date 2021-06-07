// LINT_TAG 9EF5185966A2DF25CE2E3B14C67C1F9C202A5C3FAC5391AFCE6ACBEBAEDD5475
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridGetRowIndexByKey } from '../../grid/grid.controller';

var parentScope = {};
var lookupParams = {};
var lrmc;

class SkillValidationController {
    constructor ($stateParams, $state, $q, $scope, dataService) {
        this.name = 'skillValidation';
        this.dataService = dataService;
        this.scope = $scope;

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
        // TWJ-5314 - Disable skill override function if user is samlUser and didnot have 
        this.disableSupervisorOverride = this.userData.samlUser != false || (this.userData.samlUser === true && this.userData.setupObj.suppressSsoApproval != 'T');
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
        angular.element("#supervisorOverride").modal("show");
        $("#loginIdInput").trigger("focus");
        if (!this.isNullOrEmptyString(this.supervisorLoginId)) {
            $("#loginIdInput").select();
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
                    angular.element("#skillLevelModal").modal("show");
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
                "loginId":  this.supervisorLoginId,
                "password": this.supervisorPassword
            };
            this.dataService.supervisorAuthenticate(params).then(data => {
                if (data.data.message == "INVALID_LOGIN_PASS") {
                    this.authenticateWarningMessage = this.vari[0].INVALID_LOGIN_FOR_OVERRIDE;
                    this.errorMessageShow = true;
                } else if (data.data.message == "CONTACT_SYSTEM_ADMIN") {
                    this.authenticateWarningMessage = this.vari[0].CONTACT_SYSTEM_ADMIN;
                    this.errorMessageShow = true;
                } else if (data.data.message) {
                    this.authenticateWarningMessage = data.data.message;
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
