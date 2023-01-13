// LINT_TAG 14EBBEA048215895C277CB18CAF28471957D4B593E47F275529DC3C2E24AA1C
'use strict';
import $log from 'hlog';
import ComponentController from '../../../components.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridScrollToRow, gridDoubleClick } from '../../../grid/grid.controller';
import lodash from 'lodash';

class SpcPastResultsController extends ComponentController {
    constructor(name, spcPastResultsService, dataService, $state, spcPastResultsDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.spcPastResultsService = spcPastResultsService;
        this.dataService = dataService;
        this.$state = $state;
        this.domain = spcPastResultsDomain;
        this.Scope = $scope;
        this.timeout = $timeout;
        this.messageDialogBoxService = messageDialogBoxService;
        this.spcPartResultsCaTypeGridContainer = "spcPartResultsCaTypeGridContainer";
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        if (!this.dataService.getCaReturning() && !this.$state.previousState.name.includes("app.statisticalprocesscontrol.spcpastresults")) {
            this.domain.clear();
        }
        super.activate();

        setTimeout(() => {
            this.dataService.setCaReturning(false);
        }, 0);

        this.domain.readOnly = !this.userData.menuAccessMap.SPCfrmSpcPastResults302 || this.userData.menuAccessMap.SPCfrmSpcPastResults302.accessType !== 'E' || this.userData.businessUnitObj.buIsMasterBu !== 'F';
        $log.info("SpcPastResults:", this);
        if (!this.vari) {
            this.initLanguage(timeout);
        }

        if (this.vari) {
            this.caTypeListGridConfig = this.getCaTypeListGridConfigs();
        } else {
            $scope.$on('LANGUAGE_READY', function (event, arg) {
                this.vari = this.dataService.returnLanguage();
                this.caTypeListGridConfig = this.getCaTypeListGridConfigs();
            });
        }

        let self = this;
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('tip:logout', (event) => {
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        this.getPwadmin();
    }

    getPwadmin () {
        let params = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };
        this.spcPastResultsService.getCaPwAdmin(params).then(data => {
            $log.info('get pwadmin: ', data);
            if (data.message) {
                let warningMessage = vm.vari[0][data.message] ? vm.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.caPwadmin = data.caPwadmin;
            }
        });
    }

    allowPrevRecord() {
        return this.domain.gridDataResults && this.domain.gridDataResults.length > 1 && this.domain.currentRecordIndex > 0;
    }

    prevRecord() {
        if (this.allowPrevRecord()) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
        }
    }

    allowNextRecord() {
        return this.domain.gridDataResults && this.domain.gridDataResults.length > 1 && this.domain.currentRecordIndex < this.domain.gridDataResults.length - 1;
    }

    nextRecord() {
        if (this.allowNextRecord()) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
        }
    }

    allowFirstRecord() {
        return this.domain.gridDataResults && this.domain.gridDataResults.length > 1 && this.domain.currentRecordIndex > 0;
    }

    firstRecord() {
        if (this.allowFirstRecord()) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
        }
    }

    allowLastRecord() {
        return this.domain.gridDataResults && this.domain.gridDataResults.length > 1 && this.domain.currentRecordIndex < this.domain.gridDataResults.length - 1;
    }

    lastRecord() {
        if (this.allowLastRecord()) {
            this.domain.currentRecordIndex = this.domain.gridDataResults.length - 1;
            this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        if (Object.keys(this.domain.currentSelectedRecord).length === 0 && this.domain.currentSelectedRecord.constructor === Object) {
            this.domain.sessionAvailable = false;
        } else {
            this.domain.sessionAvailable = true;
        }
        this.scope.$broadcast('SPC_PAST_RESULTS_RECORD_CHANGED');
    }

    createCa() {
        let params = {
            "businessUnit": this.userData.businessUnit,
        };
        this.spcPastResultsService.getCaTypesListForSpc(params).then(data => {
            $log.info('Received: ', data);
            if (data.message) {
                let warningMessage = vm.vari[0][data.message] ? vm.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.caTypeListGridData = data.caTypes;
                if (this.caTypeListGridData.length > 1) {
                    angular.element('#caTypeModal').modal('show');
                } else if (this.caTypeListGridData.length == 1) {
                    this.createCaWithCaType(this.caTypeListGridData[0].type);
                } else {
                    this.messageDialogBoxService.show(this.vari[0].NO_TYPES_AVAILABLE, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            }
        });
    }

    selectedCaType() {
        let rows = getGridInstance(this.spcPartResultsCaTypeGridContainer).getSelectedRowsData();
        if (rows.length > 0) {
            this.createCaWithCaType(rows[0]);
        }
    }

    getSetup() {
        if (!this.setup) {
            let params = { "businessUnit": this.userData.businessUnit };
            return this.dataService.getSpcSetup(params).then(data => {
                if (data.data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                } else if (data.data.spcSetupList.length > 0) {
                    this.setup = data.data.spcSetupList[0];
                    return true;
                } else {
                    this.messageDialogBoxService.show(this.vari[0].NO_SPC_SETUP_AVAILABLE, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
            });
        } else {
            return Promise.resolve(true);
        }
    }

    createCaWithCaType(caType) {
        this.getSetup().then(() => {
            let params_ = {
                "partNumber":   this.domain.currentSelectedRecord.partNumber,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            this.dataService.getItemMaster(params_).then(data => {
                let itemMaster = data.data.itemMaster;
                if (!itemMaster) {
                    itemMaster = {};
                }
                let workOrderPromise;
                if (this.domain.currentSelectedRecord.workOrder) {
                    let params__ = {
                        "workOrder":    this.domain.currentSelectedRecord.workOrder,
                        "businessUnit": this.domain.currentSelectedRecord.businessUnit
                    };
                    workOrderPromise = this.dataService.getWorkOrder(params__);
                } else {
                    workOrderPromise = Promise.resolve({ "data": { "workOrder": null } });
                }
                workOrderPromise.then(data => {
                    let workOrder = data.data.workOrder;
                    let params = {
                        "loginId":                 this.userData.loginId,
                        "isCaCreating":            true,
                        "isCaUpdating":            false,
                        "isCaDeleting":            false,
                        "userAcceptedAllWarnings": true,
                        "businessUnit":            this.userData.businessUnit,
                        "correct":                 {
                            "caType":            caType.type,
                            "caStatus":          'NEW',
                            "caPn":              this.domain.currentSelectedRecord.partNumber,
                            "caPnRev":           this.domain.currentSelectedRecord.partRevision,
                            "workOrder":         this.domain.currentSelectedRecord.workOrder,
                            "workCenter":        this.domain.currentSelectedRecord.workCenter,
                            "caCommodity":       itemMaster.commRefNum,
                            "caBuyer":           itemMaster.partBuyer,
                            "planner":           itemMaster.partPlanner,
                            "caDrawNum":         itemMaster.drawingNumber,
                            "productGroup":      itemMaster.prodGroup,
                            "productSubgroup":   itemMaster.productSubgroup,
                            "caPartCriticality": itemMaster.partCriticalityCode,
                            "factoryCode":       itemMaster.factoryCode,
                            "caProject":         workOrder ? workOrder.project : null,
                            "fracasIdentifier":  workOrder ? workOrder.fracasIdentifier : null,
                            "workSupervisor":    workOrder ? workOrder.workSupervisor : null,
                            "modLinkFrom":       'SPC',
                            "modLinkSn":         this.domain.currentSelectedRecord.sessionSn,
                            // mslLevel: itemMaster.mslLevel,
                            // partStdCost: itemMaster.partStdCost,
                            // partDescription: itemMaster.partDesc,
                            "businessUnit":      this.userData.businessUnit,
                            "typeRev":           caType.typeRev
                        },
                        "followupText":         '',
                        "effectivenessText":    '',
                        "dateExtendedComments": ''
                    };
                    this.spcPastResultsService.saveCaIdentification(params).then(data => {
                        if (data.isSuccess) {
                            this.handleCreatedCaRecord(data.caRecord, caType);
                        } else {
                            this.messageDialogBoxService.show('Unable to create CA! This should never happen!', this.enums.MESSAGE_DIALOG_BOX.OK);
                        }
                    });
                });
            });
        });
    }

    getNextDateInRange (caRecord, caType) {
        if (caType.containment == 'T') {
            if (caType.defaultContainDays) {
                let params = {
                    "businessUnit": this.userData.businessUnit,
                    "indexDate":    caRecord.caExtension ? caRecord.caExtension : this.dateToFrmtDate(caRecord.caDateCreat),
                    "offset":       caType.defaultContainDays
                };
                return this.dataService.getNextDateInRange(params).then(data => {
                    return data.data.nextDateInRange;
                });
            } else {
                return Promise.resolve(this.dateToFrmtDate(new Date()));
            }
        } else {
            return Promise.resolve(null);
        }
    }

    handleCreatedCaRecord(caRecord, caType) {
        let params = {
            "casn":         caRecord.casn,
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "isCaViewOnly": false
        };
        this.spcPastResultsService.getCaRecord(params).then(data => {
            if (data.message) {
                let warningMessage = vm.vari[0][data.message] ? vm.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                $log.info('getCaRecord', data);
                let caRecord = data.caResults;
                let violation = false;
                if (this.setup.activateControlRules) {
                    let subgroup = this.domain.currentSelectedRecord;
                    let xbarViolation = subgroup.xbar1OutsideZoneA === 'T' || subgroup.xbar2Of3SuccInZoneA === 'T' || subgroup.xbar4Of5SuccInZoneB === 'T' || subgroup.xbar8SuccInZoneC === 'T' || subgroup.xbar9SuccInZoneC === 'T' || subgroup.xbar6ConsTrend === 'T' || subgroup.xbar14ConsAlt === 'T' || subgroup.xbar8ConsNotInZoneC === 'T' || subgroup.xbar15ConsInZoneC === 'T';
                    let rangeViolation = subgroup.range1OutsideZoneA === 'T' || subgroup.range2Of3SuccInZoneA === 'T' || subgroup.range4Of5SuccInZoneB === 'T' || subgroup.range8SuccInZoneC === 'T' || subgroup.range9SuccInZoneC === 'T' || subgroup.range6ConsTrend === 'T' || subgroup.range14ConsAlt === 'T' || subgroup.range8ConsNotInZoneC === 'T' || subgroup.range15ConsInZoneC === 'T';
                    violation = xbarViolation || rangeViolation;
                }
                this.getNextDateInRange(caRecord, caType).then(date => {
                    let calineDList = [
                        {
                            "casn":                       caRecord.casn,
                            "caLetter":                   "A",
                            "discrepMtsn":                0,
                            "descriptionText":            violation ? this.getVariMessage('CA_GENERATED_FROM_AN_SPC_SESSION_WHERE_ONE_OR_MORE_CONTROL_RULES_WERE_VIOLATED') : null,
                            "revisedBy":                  null,
                            "revisedDate":                null,
                            "popupComplete":              'F',
                            "attachmentGrp":              0,
                            "caCategory":                 '',
                            "businessUnit":               this.userData.businessUnit,
                            "revision":                   1,
                            "isTextRevised":              violation ? 'T' : 'F',
                            "processCode":                '',
                            "caLetterOrd":                0,
                            "isPopupRevised":             'F',
                            "isAttachmentRevised":        'F',
                            "eraImplemented":             'F',
                            "eraPerformedBy":             '',
                            "dateEraComplete":            null,
                            "eraMtsn":                    0,
                            "eraAttachmentGrp":           0,
                            "isEraTextRevised":           'F',
                            "isEraAttachmentRevised":     'F',
                            "containImplemented":         'F',
                            "containPerformedBy":         '',
                            "dateContainComplete":        null,
                            "containMtsn":                0,
                            "containAttachmentGrp":       0,
                            "isContainTextRevised":       'F',
                            "isContainAttachmentRevised": 'F',
                            "d2ProblemDefined":           'F',
                            "dateContainmentDue":         date,
                            "isLetterDeleted":            'F',
                            "defectLocation":             '',
                            "riskCompleted":              'F',
                            "riskCompletedBy":            '',
                            "dateRiskCompleted":          null,
                            "riskMtsn":                   0,
                            "riskAttachmentGrp":          0,
                            "isRiskTextRevised":          'F',
                            "isRiskAttachmentRevised":    'F',
                            "riskAssessmentLevel":        ''
                        }
                    ];
                    let params_ = {
                        "caLineDList":  calineDList,
                        "casn":         caRecord.casn,
                        "businessUnit": this.userData.businessUnit,
                        "loginId":      this.userData.loginId,
                        "correct":      {
                            ...lodash.cloneDeep(caRecord),
                            "nextEscDate": caRecord.nextEscDate ? this.dateToFrmtDate(caRecord.nextEscDate) : null,
                        },
                        "riskInitiated": false
                    };
                    //               this.dataService.setCaData(data);
                    // this.dataService.setCaReturnState(this.$state.current.name);
                    this.dataService.saveCaDiscrepancy(params_).then(() => {
                        this.$state.go('app.correctiveaction.caidentification', { "caParams": data, "caReturnState": this.$state.current.name } );
                    });
                });
            }
        });
    }

    getCaTypeListGridConfigs () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.spcPastResultsService.getCaTypeListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady' );
            superOnContentReady( e );
            var keys = e.component.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( 0 );
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                e.component.selectRows(e.key, false);
            }
        };
        return gridConfig;
    }
}

export default SpcPastResultsController;
