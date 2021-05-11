// LINT_TAG 170689762253B8330B848593D761B560666D9DB0AF676166026836B1D628ABD4
'use strict';
import $log from 'hlog';
import RskTypeController from '../rskType.controller';
import GridController from '../../../../../grid/grid.controller';
import TreeListController, { getTreeListInstance } from "../../../../../treeList/treeList.controller";
import { getDefaultHtmlEditorConfig } from '../../../../../components.controller';

class RskPopUpController extends RskTypeController {
    constructor(rskPopUpService, dataService, $state, rskTypeDomain, $stateParams, $q, $scope, $location, $timeout, rskTypeService, messageDialogBoxService) {
        super("rskPopUp", rskTypeService, dataService, $state, rskTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.rskPopUpService = rskPopUpService;
        this.parentScope = $scope.$parent.$parent;
        this.ca6mPopUpGridContainer = 'ca6mPopUpGridContainer';
        this.caSupplierRecoveryContainer = this.enums.POP_UP_78_SUPPLIER_RECOVERY_CONTAINER;
        this.identPopUps = [
            {
                "value": 0,
                "label": ""
            }
        ];
        this.dispPopUps = [
            {
                "value": 0,
                "label": ""
            },
            {
                "value": 81,
                "label": this.vari[0].CA_6M_POPUP
            },
            {
                "value": 78,
                "label": this.vari[0].SUPPLIER_RECOVERY_POPUP
            }
        ];
        this.caCoPopUps = [
            {
                "value": 0,
                "label": ""
            },
            {
                "value": 81,
                "label": this.vari[0].CA_6M_POPUP
            },
            {
                "value": 78,
                "label": this.vari[0].SUPPLIER_RECOVERY_POPUP
            }
        ];
        this.flwPopUps = [
            {
                "value": 0,
                "label": ""
            },
            {
                "value": 81,
                "label": this.vari[0].CA_6M_POPUP
            }
        ];
        this.ca6mPopUpGridConfig = this.getCa6mPopUpGridConfig();
        this.caSupplierRecoveryGridConfig = this.getCaSupplierRecoveryPopUpGridConfig();
        this.remarksAttachmentSettings = {
            "isViewOnly":          true,
            "moduleType":          "CA",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        let self = this;
    }

    clickPreviewPopUp(typePopup) {
        if (typePopup != null && typePopup > 0) {
            if (typePopup == 81) {
                setTimeout(() => {
                    angular.element('#ca6mPopUpForm').modal('show');
                }, 0);
            }
            else if (typePopup == 78) {
                setTimeout(() => {
                    angular.element('#caSupplierRecoveryPopUpForm').modal('show');
                }, 0);
            }
        }
    }

    clickCa6mPopUpOkFunction () {
        angular.element('#ca6mPopUpForm').modal('hide');
    }

    getCa6mPopUpGridConfig() {
        let treeListConfig = new TreeListController().getGridDefaultConfig();
        treeListConfig.keyExpr = 'gDllCodesPk';
        treeListConfig.columns = this.getCa6mPopUpGridColumns(this.vari[0]);
        treeListConfig.parentIdExpr = 'parentPk';
        return treeListConfig;
    }

    getCa6mPopUpGridColumns(lang) {
        let columns = [
            {
                "alignment": 'left',
                "dataField": 'codeId',
                "caption":   lang.CA_6M_POPUP_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'codeDesc',
                "caption":   lang.DESCRIPTION
            }
        ];
        return columns;
    }

    getCaSupplierRecoveryPopUpGridConfig() {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.getCaSupplierRecoveryPopUpGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 250;
        return gridConfig;
    }

    getRemarksConfig() {
        let self = this;
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = true;
        return editorConfig;
    }

    clickCaSupplierRecoveryPopUpOkFunction () {
        angular.element('#caSupplierRecoveryPopUpForm').modal('hide');
    }

    getCaSupplierRecoveryPopUpGridColumns(lang) {
        let columns = [
            {
                "alignment": 'left',
                "dataField": 'referenceDocument',
                "caption":   lang.REFERENCE_DOCUMENT
            },
            {
                "alignment": 'center',
                "dataField": 'documentType',
                "caption":   lang.DOCUMENT_TYPE
            },
            {
                "alignment":    'center',
                "dataField":    'dateAdded',
                "dataType":     'date',
                "caption":      lang.DATE_ADDED,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'description',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment":    'center',
                "dataField":    'enteredBy',
                "caption":      lang.ENTERED_BY,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'enteredByName',
                "caption":      lang.ENTERED_BY_NAME,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'laborHours',
                "dataType":  'number',
                "caption":   lang.LABOR_HOURS,
                "format":    {
                    "type":      'fixedPoint',
                    "precision": 1
                }
            },
            {
                "alignment": 'center',
                "dataField": 'laborRate',
                "dataType":  'number',
                "caption":   lang.LABOR_RATE,
                "format":    {
                    "type":      'fixedPoint',
                    "precision": 2
                }
            },
            {
                "alignment":    'center',
                "dataField":    'laborCost',
                "dataType":     'number',
                "caption":      lang.LABOR_COST,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'otherCost',
                "dataType":  'number',
                "caption":   lang.OTHER_COST,
                "format":    {
                    "type":      'fixedPoint',
                    "precision": 1
                }
            },
            {
                "alignment": 'center',
                "dataField": 'materialCost',
                "dataType":  'number',
                "caption":   lang.MATERIAL_COST,
                "format":    {
                    "type":      'fixedPoint',
                    "precision": 1
                }
            },
            {
                "alignment":    'center',
                "dataField":    'totalCost',
                "dataType":     'number',
                "caption":      lang.TOTAL_COST,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'recoveryStatus',
                "caption":   lang.RECOVERY_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'recoveredAmount',
                "dataType":  'number',
                "caption":   lang.RECOVERED_AMOUNT,
                "format":    {
                    "type":      'fixedPoint',
                    "precision": 2
                }
            },
            {
                "alignment": 'center',
                "dataField": 'processedBy',
                "caption":   lang.PROCESSED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateProcessed',
                "dataType":  'date',
                "caption":   lang.DATE_PROCESSED
            }
        ];
        return columns;
    }
}

export default RskPopUpController;