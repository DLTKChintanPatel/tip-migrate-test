// LINT_TAG 2E6C0E5B563ADB6F8E030425FD5D04ED6FD6528D69C281A53D09954312BC6B40
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};
var currentScope = null;

class PersonnelToSkillRelPrompt {
    constructor($stateParams, $state, $q, $scope, dataService) {
        this.name = 'personnelToSkillRelPrompt';
        this.dataService = dataService;
        this.skillRelationListGridContainer = 'skillRelationListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
        currentScope = this;
    }

    initialize() {
        $('#personnelToSkillRelationRelUpdatePrompt').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#personnelToSkillRelationRelUpdatePrompt').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#personnelToSkillRelationRelUpdatePrompt').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#personnelToSkillRelationRelUpdatePrompt').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.skillRelationListGridConfig = this.getSkillRelationListGridConfig();
        this.skillRelationListGridData = [];
        this.findForm = {};
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    getSkillRelationListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getSkillRelationListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['bindingOptions'] =  {
            "dataSource": 'vm.results'
        };
        gridConfig['height'] = 320;
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
        };
        return gridConfig;
    }

    getSkillRelationListGridColumns(lang) {
        this.columns = [
            {
                "alignment": 'center',
                "dataField": 'skillLevel',
                "caption":   lang.SKILL_LEVEL,
            },
            {
                "alignment": 'center',
                "dataField": 'skillReq',
                "caption":   lang.SKILL_REQUIRED,
            },
            {
                "alignment": 'center',
                "dataField": 'skillDesc',
                "caption":   lang.DESCRIPTION,
            },
            {
                "alignment": 'center',
                "dataField": 'dateSkillObtained',
                "caption":   lang.DATE_SKILL_OBTAINED,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'dateSkillExpires',
                "dataType":  'date',
                "caption":   lang.DATE_SKILL_EXPIRES,
            },
            {
                "alignment": 'center',
                "dataField": 'dateExtended',
                "dataType":  'date',
                "caption":   lang.DATE_EXTENDED,
            },
            {
                "alignment": 'center',
                "dataField": 'reasonModified',
                "caption":   lang.REASON_FOR_REVISION,
            },
            {
                "alignment": 'center',
                "dataField": 'testScore',
                "caption":   lang.TEST_SCORE,
            },
            {
                "alignment": 'center',
                "dataField": 'dateTested',
                "dataType":  'date',
                "caption":   lang.DATE_TESTED,
            },
            {
                "alignment": 'center',
                "dataField": 'testResult',
                "caption":   lang.TEST_RESULT,
            }
        ];

        return this.columns;
    }

    updateRelation() {
        if (this.updateType == "U") {
            let params = {
                "businessUnit":   currentScope.businessUnit,
                "pisn":           currentScope.pisn,
                "loginid":        currentScope.currentLoginId,
                "includeHistory": this.includeHistory,
                "newLoginId":     currentScope.updatedLoginId
            };
            this.dataService.updatePersonnelToSkillRealtionByPrompt(params).then(data =>{
                if (data.data.message) {
                    this.warningMessageForPrompt = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                    angular.element("#warningMessageForPromptModal").modal("show");
                } else {
                    angular.element("#personnelToSkillRelationRelUpdatePrompt").modal("hide");
                }
            });
        } else if (this.updateType == "D") {
            angular.element("#personnelToSkillRelationRelUpdatePrompt").modal("hide");
        }
    }
}

export function showPersonnelToSkillRelPromptModal(pageScope, oldRecord, newRecord) {
    parentScope = pageScope;

    if (oldRecord && newRecord) {
        currentScope.currentLoginId = oldRecord.loginid;
        currentScope.currentPersonnelId = oldRecord.personnelId;
        currentScope.updatedLoginId = newRecord.loginid;
        currentScope.updatedPersonnelId = newRecord.personnelId;
        currentScope.businessUnit = oldRecord.businessUnit;
        currentScope.pisn = oldRecord.pisn;
        currentScope.includeHistory = true;
        if (oldRecord.loginid && oldRecord.businessUnit && oldRecord.pisn > 0) {
            let params = {
                "businessUnit": oldRecord.businessUnit,
                "loginId":      oldRecord.loginid,
                "pisn":         oldRecord.pisn
            };
            pageScope.dataService.getSkillLevelListByPersonnelAndLoginId(params).then(data =>{
                if (data.data.message) {
                    currentScope.warningMessageForPrompt = parentScope.vari[0][data.data.message] ? parentScope.vari[0][data.data.message] : data.data.message;
                    angular.element("#warningMessageForPromptModal").modal("show");
                } else {
                    currentScope.skillRelationListGridData = data.data.skillRealtionList ? data.data.skillRealtionList : [];
                    if (currentScope.skillRelationListGridData && currentScope.skillRelationListGridData.length > 0) {
                        currentScope.updateType = "U";
                        angular.element("#personnelToSkillRelationRelUpdatePrompt").modal("show");
                    }
                }
            });
        }
    }
}

export default PersonnelToSkillRelPrompt;