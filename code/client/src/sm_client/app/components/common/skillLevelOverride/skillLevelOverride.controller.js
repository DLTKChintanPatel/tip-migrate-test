// LINT_TAG 6AE3E01164839E2DDC5641E555B164670BFE4B08D62683509D24B47C4FD32ADE
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import Enums from '../enums';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};
var childScope = {};

class SkillLevelOverrideController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService, messageDialogBoxService) {
        this.name = 'SkillLevelOverride';
        this.timeout = $timeout;
        this.dataService = dataService;
        this.skillLevelOverrideListGridContainer = 'skillLevelOverrideListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.enums = new Enums();
        this.messageDialogBoxService = messageDialogBoxService;
        this.initialize();
        childScope = this;
    }

    initialize() {
        $('#skillLevelOverrideModal').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#skillLevelOverrideModal').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#skillLevelOverrideModal').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#skillLevelOverrideModal').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.skillLevelOverrideListGridConfig = this.getSkillLevelOverrideListGridConfig();
        this.skillLevelOverrideListGridData = [];
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    setup (moduleType, moduleType2, sn) {
        this.moduleType = moduleType;
        this.moduleType2 = moduleType2;
        this.sn = sn;
        this.initAttachmentBars();
        this.loadData();
        angular.element('#skillLevelOverrideModal').modal('show');
    }

    loadData() {
        this.skillLevelOverrideListGridData = [];
        let params = {
            "moduleType":   this.moduleType,
            "sn":           this.sn,
            "businessUnit": this.userData.businessUnit
        };

        this.dataService.getGSkillLevelOverrideList(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                this.messageDialogBoxService.show(this.vari[0][this.warningMessage] ? this.vari[0][this.warningMessage] : this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.skillLevelOverrideListGridData = data.data.gSkillLevelOverrideList;
                for (let item of this.skillLevelOverrideListGridData) {
                    if (item.overrideMtsn) {
                        let params1 = {
                            "moduleType":   this.moduleType2,
                            "rStatus":      "A",
                            "mtsn":         item.overrideMtsn,
                            "businessUnit": item.businessUnit
                        };
                        this.dataService.getMemoText(params1).then(data => {
                            item.overrideText = data.data.text;
                        });
                    } else {
                        item.overrideText = '';
                    }
                }
            }
        });
    }

    getSkillLevelOverrideListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getSkillLevelOverrideListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['bindingOptions'] =  {
            "dataSource": 'vm.results'
        };
        gridConfig['selection'] = {
            "mode": 'single'
        };
        gridConfig['height'] = 320;
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            var dataGrid = getGridInstance(this.skillLevelOverrideListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
            }
        };
        gridConfig['onSelectionChanged'] = (e) => {
            let row = e.selectedRowsData[0];
            if (row) {
                this.skillLevelOverrideAttachSettings.attachmentGrp = row.overrideAttachmentGrp;
            }
        };
        return gridConfig;
    }

    initAttachmentBars () {
        this.skillLevelOverrideAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          this.moduleType2,
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
    }

    getSkillLevelOverrideListGridColumns(lang) {
        this.columns = [
            {
                "alignment": 'center',
                "dataField": 'whoApproved',
                "dataType":  'string',
                "caption":   lang.OVERRIDE_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateApproved',
                "dataType":  'datetime',
                "caption":   lang.OVERRIDE_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'overrideText',
                "dataType":  'string',
                "caption":   lang.OVERRIDE_COMMENTS
            },
        ];

        return this.columns;
    }
}

export function openSkillLevelOverride(pageScope, moduleType, moduleType2, sn) {
    parentScope = pageScope;
    childScope.setup(moduleType, moduleType2, sn);
}

export default SkillLevelOverrideController;