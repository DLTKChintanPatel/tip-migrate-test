// LINT_TAG 606C4EBA3F23A97840D947E6C46342ADB142ECDD922EEFF0548B2D612B0978BA
'use strict';
import $log from 'hlog';
import EventsController from '../events.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../../../grid/grid.controller';

class EventsFormViewController extends EventsController {
    constructor(eventsFormViewService, dataService, $state, eventsdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService, $compile) {
        super(eventsFormViewService, dataService, $state, eventsdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService, $compile);
        this.scope = $scope;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.eventsFormViewService = eventsFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.domain = eventsdomain;

        this.record = {};
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.record = angular.copy(this.domain.currentSelectedRecord);
        }

        if (this.domain.recordEdited) {
            this.createRecord();
        }

        this.manageAccess(this.record);

        this.auditGridListContainer = this.enums.EVENTS_AUDIT_LIST_GRID_CONTAINER;
        this.auditGenericName = this.enums.EVENTS_AUDIT_LIST_GENERIC_NAME;
        this.auditGridData = [];
        this.auditGridListConfig = this.getAuditListGridConfigs(this);

        $scope.$on('RECORD_CHANGED', (event, arg) => {
            this.record = angular.copy(this.domain.currentSelectedRecord);
            this.manageAccess(this.record);
        });
        $scope.$on('SAVE_DATA', (event, arg) => {
            if (this.record.eventType && this.record.eventType != "") {
                this.saveData(this.record).then(success => {
                    if (success) {
                        this.record = angular.copy(this.domain.currentSelectedRecord);
                        this.manageAccess(this.record);
                    }
                });
            } else {
                this.messageDialogBoxService.show(this.getVariMessage('PLEASE_ENTER_A_VALUE_BEFORE_CONTINUING'), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.timeout(() => {
                        $('#eventType').focus();
                    }, 100);
                });
            }
        });
        $scope.$on('CANCEL_DATA', (event, arg) => {
            this.record = angular.copy(this.domain.currentSelectedRecord);
            this.manageAccess(this.record);
        });
        $scope.$on('CREATE_DATA', (event, arg) => {
            this.createRecord();
            this.manageAccess(this.record);
        });
        $scope.$on('DELETE_DATA', (event, arg) => {
            this.record = angular.copy(this.domain.currentSelectedRecord);
            this.manageAccess(this.record);
        });

        $scope.$on('$stateChangeStart', (event, toState, toParams, fromState, fromParams) => {
            if (this.domain.recordEdited) {
                event.preventDefault();
                this.messageDialogBoxService.show(this.getVariMessage('SAVE_DATA_WARNING'), this.enums.MESSAGE_DIALOG_BOX.OK);
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        });

        $('#auditTrail').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#auditTrail').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#auditTrail').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#auditTrail').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
    }

    createRecord () {
        this.record = {
            "eventType":                 null,
            "description":               null,
            "RStatus":                   'A',
            "businessUnit":              this.userData.businessUnit,
            "cascadeEvent":              'F',
            "incrIntervalItems":         'F',
            "incrIntItemHours":          'F',
            "incrIntItemUse":            'F',
            "resetIntervalItems":        'F',
            "resetIntItemHours":         'F',
            "resetIntItemUse":           'F',
            "incrUseSegAdvInterval":     'F',
            "incrUseSegResetInterval":   'F',
            "incrHoursSegAdvInterval":   'F',
            "incrHoursSegResetInterval": 'F',
            "uiConfigWidth":             null,
            "uiConfigHeight":            null,
            "whoModified":               null,
            "dateModified":              null,
            "revision":                  0
        };
    }

    updateIncrIntervalItems () {
        this.timeout(() => {
            if (this.record.incrIntervalItems != 'T') {
                this.record.incrIntItemHours = 'F';
                this.record.incrIntItemUse = 'F';
            }
            this.domain.recordIsEdited();
        }, 0);
    }

    updateResetIntervalItems () {
        this.timeout(() => {
            if (this.record.resetIntervalItems != 'T') {
                this.record.resetIntItemHours = 'F';
                this.record.resetIntItemUse = 'F';
            }
            this.domain.recordIsEdited();
        }, 0);
    }

    auditTrail () {
        let params = {
            "eventType":    this.record.eventType,
            "businessUnit": this.record.businessUnit
        };
        this.dataService.getEventAudit(params).then(result => result.data).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.auditGridData.splice(0, this.auditGridData.length, ...data.eventAuditList);
                this.firstLoad = true;
                angular.element('#auditTrail').modal('show');
            }
        });
    }

    getAuditListGridConfigs (self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getAuditListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            'dataSource': 'vm.results'
        };
        gridConfig.groupPanel = {
            "emptyPanelText": ''
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            if (self.auditGridData.length > 0) {
                if (e.component.getSelectedRowKeys().length == 0 && self.firstLoad) {
                    e.component.selectRowsByIndexes([ 0 ]);
                }
                self.firstLoad = true;
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.auditGridListContainer, self.auditGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.auditGridListContainer, self.auditGenericName, self.gridConfigList, self.vari[0], false);
        };
        return gridConfig;
    }

    getAuditListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'revision',
                "dataType":  'number',
                "caption":   lang.REVISION
            },            {
                "alignment": 'center',
                "dataField": 'eventType',
                "dataType":  'string',
                "caption":   lang.EVENT_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'description',
                "dataType":  'string',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment":          'center',
                "dataField":          'cascadeEvent',
                "dataType":           'boolean',
                "caption":            lang.CASCADE_EVENT,
                "calculateCellValue": (data) => {
                    return (data.cascadeEvent == 'T' || data.cascadeEvent == true) ? true : false;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'incrIntervalItems',
                "dataType":           'boolean',
                "caption":            lang.INCREMENT_INTERVAL_ITEMS,
                "calculateCellValue": (data) => {
                    return (data.incrIntervalItems == 'T' || data.incrIntervalItems == true) ? true : false;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'incrIntItemHours',
                "dataType":           'boolean',
                "caption":            `${lang.INCREMENT_INTERVAL_ITEMS} - ${lang.HOURS}`,
                "calculateCellValue": (data) => {
                    return (data.incrIntItemHours == 'T' || data.incrIntItemHours == true) ? true : false;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'incrIntItemUse',
                "dataType":           'boolean',
                "caption":            `${lang.INCREMENT_INTERVAL_ITEMS} - ${lang.USE}`,
                "calculateCellValue": (data) => {
                    return (data.incrIntItemUse == 'T' || data.incrIntItemUse == true) ? true : false;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'resetIntervalItems',
                "dataType":           'boolean',
                "caption":            lang.RESET_INTERVAL,
                "calculateCellValue": (data) => {
                    return (data.resetIntervalItems == 'T' || data.resetIntervalItems == true) ? true : false;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'resetIntItemHours',
                "dataType":           'boolean',
                "caption":            `${lang.RESET_INTERVAL} - ${lang.HOURS}`,
                "calculateCellValue": (data) => {
                    return (data.resetIntItemHours == 'T' || data.resetIntItemHours == true) ? true : false;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'resetIntItemUse',
                "dataType":           'boolean',
                "caption":            `${lang.RESET_INTERVAL} - ${lang.USE}`,
                "calculateCellValue": (data) => {
                    return (data.resetIntItemUse == 'T' || data.resetIntItemUse == true) ? true : false;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'incrUseSegAdvInterval',
                "dataType":           'boolean',
                "caption":            `${lang.INCREMENT_USE_SEGMENTS} - ${lang.ADVANCE_INTERVAL}`,
                "calculateCellValue": (data) => {
                    return (data.incrUseSegAdvInterval == 'T' || data.incrUseSegAdvInterval == true) ? true : false;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'incrUseSegResetInterval',
                "dataType":           'boolean',
                "caption":            `${lang.INCREMENT_USE_SEGMENTS} - ${lang.RESET_INTERVAL}`,
                "calculateCellValue": (data) => {
                    return (data.incrUseSegResetInterval == 'T' || data.incrUseSegResetInterval == true) ? true : false;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'incrHoursSegAdvInterval',
                "dataType":           'boolean',
                "caption":            `${lang.INCREMENT_HOURS_SEGMENTS} - ${lang.ADVANCE_INTERVAL}`,
                "calculateCellValue": (data) => {
                    return (data.incrHoursSegAdvInterval == 'T' || data.incrHoursSegAdvInterval == true) ? true : false;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'incrHoursSegResetInterval',
                "dataType":           'boolean',
                "caption":            `${lang.INCREMENT_HOURS_SEGMENTS} - ${lang.RESET_INTERVAL}`,
                "calculateCellValue": (data) => {
                    return (data.incrHoursSegResetInterval == 'T' || data.incrHoursSegResetInterval == true) ? true : false;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataType":  'date',
                "dataField": 'dateModified',
                "format":    'MM/dd/yyyy HH:mm:ss',
                "caption":   lang.DATE_REVISED
            },
        ];
        return columns;
    }
}

export default EventsFormViewController;
