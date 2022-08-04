import { Component, Input, OnInit, ViewChild } from "@angular/core";
import DataSource from "devextreme/data/data_source";
import lodash from "lodash";
import $log from 'hlog';
import DataService from "src/sm_client/app/common/dataservice/dataService";
import Enums from "../../common/enums";
import MessageDialogBoxService from "../../messageDialogBox/messageDialogBox.service";
import { GridComponent } from "../../tipBasicComponents/grid/grid.component";
import { GridHelper } from "../../tipBasicComponents/grid/gridHelper.util";
import { ApqSubscriptionService } from "./apqSubscription.svc";
import { ColumnEditCellTemplateData } from "devextreme/ui/data_grid";
import { ValueChangedEvent } from "devextreme/ui/text_box";
import { TipGridConfig } from "../../tipBasicComponents/grid/grid.types";
import { LoginIdFindFormComponent } from "../../common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { getRestrictSupplierParamInfoObj, getVariMessage } from "src/sm_client/app/utils/tipUtils";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { ApqSubscriptionInfoDTO } from "src/sm_client/app/common/dataservice/dto/apqSubscriptionInfoDTO.model";
import { GSubscriptionIdent } from "src/sm_client/app/common/dataservice/domain/gSubscriptionIdent.model";
import { ApqSubscriptionDeleteRequestDTO } from "src/sm_client/app/common/dataservice/dto/apqSubscriptionDeleteRequestDTO.model";
import { ApqSubscriptionListRequestDTO } from "src/sm_client/app/common/dataservice/dto/apqSubscriptionListRequestDTO.model";
import { SubscriptionIdentifierListRequestDTO } from "src/sm_client/app/common/dataservice/dto/subscriptionIdentifierListRequestDTO.model";
import { FindFormLoginIdRequestDTO } from "src/sm_client/app/common/dataservice/dto/findFormLoginIdRequestDTO.model";

export type ApqSubscriptionParentInfo = {
    siteCode?: any;
    supplier?: any;
    supplierRestricted?: any;
    allowSubscribeAllLogin?: string;
    allowSubscribeOwnLogin?: string;
    apqsn?: number
}
@Component({
    templateUrl: './apqSubscription.html',
    selector: "tip-apq-subscription"
})
export class ApqSubscriptionComponent implements OnInit {
    enums = new Enums();
    apqSubscriptionGridContainer: string;
    apqSubscriptionGridGenericName: string;
    apqSubscriptionGridHelper: GridHelper
    userData: any;
    @Input() vari: any;
    apqSubscriptionGridData: ApqSubscriptionInfoDTO[];
    currentGridResults: ApqSubscriptionInfoDTO[];
    currentApqSubIndex: number;
    sortOptions: any;
    filter: any;
    apqSubMapSource: any;
    apqSubscriptionModified: boolean;
    apqSubscriptionModifiedRow: any;
    apqSubscriptionSavedRow: any;
    firstLoad: boolean;
    apqSubscriptionGridConfig: TipGridConfig<ApqSubscriptionInfoDTO>;
    parentInfo: ApqSubscriptionParentInfo;
    subscriptionIdentifiers: GSubscriptionIdent[];
    apqSubscriptionGrid: GridComponent;
    @ViewChild(GridComponent) set apqSubscriptionGridInit(element: GridComponent) {
        if(element) {
            this.apqSubscriptionGrid = element;
            this.setGridHelper();
            this.apqSubscriptionGridConfig = this.getApqSubscriptionGridConfig();
        }
    }
    findFormClickedRowIndex: number;
    loginIdFindFormLoaded: boolean = false;
    loginFindForm: LoginIdFindFormComponent;
    @ViewChild(LoginIdFindFormComponent) set loginFindFormInit(element: LoginIdFindFormComponent) {
        if(element && this.loginIdFindFormLoaded) {
            this.loginFindForm = element;
            this.openLoginIdFindForm(this.findFormClickedRowIndex);
        }
    }
    loginIdRowIndex: any;
    loginIdRecords: any[];
    constructor(private apqSubscriptionService: ApqSubscriptionService,
        private dataService: DataService, private messageDialogBoxService: MessageDialogBoxService,
        private angularDataService: AngularDataService) {
        this.apqSubscriptionGridContainer = this.enums.APQ_SUBSCRIPTION_GRID_CONTAINER;
        this.apqSubscriptionGridGenericName = this.enums.APQ_SUBSCRIPTION_GRID_GENERIC_NAME;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
    }

    ngOnInit(): void {
        this.getSubscriptionIdentifiers();
    }

    setGridHelper() {
        if(this.apqSubscriptionGrid && !this.apqSubscriptionGridHelper) {
            this.apqSubscriptionGridHelper = new GridHelper(this.dataService,
                this.apqSubscriptionGridContainer, this.apqSubscriptionGridGenericName,
                this.apqSubscriptionGrid.getGridInstance());
        }
    }

    configure() {
        this.apqSubscriptionGridData = [];
        this.currentGridResults = [];
        this.currentApqSubIndex = -1;
        this.sortOptions = null;
        this.filter = null;
        this.apqSubMapSource = null;
        this.apqSubscriptionModified = false;
        this.apqSubscriptionModifiedRow = null;
        this.apqSubscriptionSavedRow = null;
        this.firstLoad = true;
        if (this.apqSubscriptionGrid) {
            this.setGridHelper();
            this.apqSubscriptionGridConfig = this.getApqSubscriptionGridConfig();
        }
        this.loadApqSubscriptionList();
    }

    loadApqSubscriptionList() {
        let params: ApqSubscriptionListRequestDTO = {
            "apqsn":        this.parentInfo.apqsn,
            "businessUnit": this.userData.businessUnit
        };
        this.apqSubscriptionService.getApqSubscriptionList(params).subscribe(data => {
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.apqSubscriptionGridData = data.subscriptions;
                this.apqSubMapSource = new DataSource({
                    "store":    lodash.cloneDeep(this.apqSubscriptionGridData),
                    "paginate": false
                });
                this.currentGridResults = this.apqSubMapSource.store()._array;
            }
            this.apqSubscriptionGrid.getGridInstance().refresh();
        });
    }

    getApqSubscriptionGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.apqSubscriptionGridContainer);
        gridConfig.columns = this.apqSubscriptionService.getApqSubscriptionGridColumns( this.vari[0], this.subscriptionIdentifiers );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = '350';
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": this.parentInfo.allowSubscribeOwnLogin === 'T' ||
                                this.parentInfo.allowSubscribeAllLogin === 'T'
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady( e );
            if (this.apqSubscriptionGridData && this.apqSubscriptionGridData.length > 0) {
                if (this.firstLoad) {
                    let keys = e.component.getSelectedRowKeys();
                    if (keys.length == 0) {
                        e.component.selectRowsByIndexes([0]);
                        this.currentApqSubIndex = 0;
                    } else {
                        this.currentApqSubIndex = this.currentGridResults.findIndex(item => item.apqSubscriptionRelationPk === keys[0].apqSubscriptionRelationPk);
                    }
                    this.firstLoad = false;
                }
                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = e.component.getDataSource() ? e.component.getDataSource().sort() : null;
                if (JSON.stringify(newFilter) !== JSON.stringify(this.filter) || JSON.stringify(newSortOptions) !== JSON.stringify(this.sortOptions)) {
                    this.sortOptions = newSortOptions;
                    this.filter = newFilter;
                    if (this.apqSubMapSource) {
                        this.apqSubMapSource.filter(this.filter ? this.filter : null);
                        this.apqSubMapSource.sort(this.sortOptions ? this.sortOptions : null);
                        let lastSelectedRow = null;
                        if (this.currentApqSubIndex != -1) {
                            lastSelectedRow = this.currentGridResults[this.currentApqSubIndex];
                        }
                        this.currentGridResults = this.apqSubMapSource.store() ? this.apqSubMapSource.store()._array : [];
                        if (newFilter || newSortOptions) {
                            this.apqSubMapSource.load()
                                .done(function (items) {
                                    $log.info('My filtered datasource', items);
                                    this.currentGridResults = items;
                                    if (lastSelectedRow) {
                                        this.currentApqSubIndex = this.currentGridResults.findIndex(row => row.apqSubscriptionRelationPk === lastSelectedRow.apqSubscriptionRelationPk);
                                    }
                                });
                        }
                    }
                }
            }
        };

        gridConfig.onRowUpdated = (e) => {
            e.component.byKey(e.key).then(data => {
                this.apqSubscriptionModified = true;
                this.apqSubscriptionModifiedRow = data;
            });
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);
            if (e.parentType === 'dataRow') {
                if ( this.apqSubscriptionModified && (e.row.data.apqSubscriptionRelationPk != this.apqSubscriptionModifiedRow.apqSubscriptionRelationPk) ) {
                    e.editorOptions.disabled = true;
                } else if (e.dataField === 'loginid') {
                    if (this.parentInfo.allowSubscribeAllLogin != 'T') {
                        e.editorOptions.disabled = true;
                    } else {
                        e.editorOptions.disabled = false;
                    }
                } else if (e.dataField === 'subscriptionIdent') {
                    e.editorOptions.maxLength = 30;
                    e.editorOptions.onValueChanged = (args) => {
                        $log.info('onValueChanged', args);
                        e.row.data['subscriptionIdent'] = args.value;
                        if (!this.apqSubscriptionModified && !this.apqSubscriptionSavedRow) {
                            this.apqSubscriptionSavedRow = lodash.cloneDeep(e.row.data);
                        }
                        this.apqSubscriptionModified = true;
                        this.apqSubscriptionModifiedRow = e.row.data;
                    };
                } else {
                    e.editorOptions.disabled = false;
                }
            }
        };
        // let superCustomizeColumns = gridConfig.customizeColumns;
        // gridConfig.customizeColumns = (columns, index) => {
        //     superCustomizeColumns(columns, index);
        //     $.each(columns, (index_, col) => {
        //         if (col.dataField === 'loginid') {
        //             if (selfScope.parentInfo.allowSubscribeAllLogin === 'T') {
        //                 col.cellTemplate = (container, options) => {
        //                     if (options.data.loginid) {
        //                         container.append(`${options.data.loginid} `);
        //                     } else {
        //                         container.append(`${""} `);
        //                     }
        //                     container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openLoginIdFindForm(${options.rowIndex})"></i>`)(this.scope));
        //                 };
        //                 col.editCellTemplate = (cellElement, options) => {
        //                     $('<div>')
        //                         .appendTo(cellElement)
        //                         .dxTextBox({
        //                             "value":     options.data.loginid,
        //                             "inputAttr": {
        //                                 'style': "text-transform: lowercase"
        //                             },
        //                             "onValueChanged": (e) => {
        //                                 options.setValue(e.value ? e.value.toLowerCase() : '');
        //                                 self.apqSubscriptionModified = true;
        //                                 self.apqSubscriptionModifiedRow = angular.copy(self.currentGridResults[self.currentApqSubIndex]);
        //                                 self.apqSubscriptionModifiedRow.loginid = e.value ? e.value.toLowerCase() : '';
        //                                 this.getLoginIdAdditionalValues(e.value.toLowerCase());
        //                             }
        //                         });
        //                     let template = "";
        //                     template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
        //                     style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openLoginIdFindForm(${options.rowIndex})">`;
        //                     template += `</i>`;
        //                     cellElement.append(self.$compile(template)(self.scope));
        //                 };
        //             }
        //         } else if (col.dataField === 'subscriptionIdent') {
        //             col.lookup = {
        //                 "dataSource": options => {
        //                     let dataSourceConfiguration = {
        //                         "store": this.subscriptionIdentifiers
        //                     };
        //                     return dataSourceConfiguration;
        //                 },
        //                 "valueExpr":   'subscriptionIdent',
        //                 "displayExpr": 'subscriptionIdent'
        //             };
        //         }
        //     });
        // };

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            let index = this.currentGridResults.findIndex(row => row.apqSubscriptionRelationPk === e.data.apqSubscriptionRelationPk);
            if (index != this.currentApqSubIndex) {
                e.cancel = true;
            }
        };

        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (this.apqSubscriptionModified === false) {
                this.currentApqSubIndex = this.currentGridResults.findIndex(row => row.apqSubscriptionRelationPk === e.selectedRowsData[0].apqSubscriptionRelationPk);
            } else {
                e.component.selectRowsByIndexes([this.currentApqSubIndex]);
            }
        };

        gridConfig.onCellClick = ( e ) => {
            $log.info( 'onCellClick', e );
            if (this.apqSubscriptionModified === false) {
                let index = this.currentGridResults.findIndex(row => row.apqSubscriptionRelationPk === e.data.apqSubscriptionRelationPk);
                this.apqSubscriptionSavedRow = lodash.cloneDeep(e.data);
                if (index > -1) {
                    this.currentApqSubIndex = index;
                }
                e.component.selectRowsByIndexes([this.currentApqSubIndex]);
            }
        };

        gridConfig.stateStoring = this.apqSubscriptionGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.apqSubscriptionGridHelper.getToolBarConfig(gridConfig.columns)
        return gridConfig;
    }

    onLoginCellValueChanged(options: ColumnEditCellTemplateData, e: ValueChangedEvent) {
        options.setValue(e.value ? e.value.toLowerCase() : '');
        this.apqSubscriptionModified = true;
        this.apqSubscriptionModifiedRow = lodash.cloneDeep(this.currentGridResults[this.currentApqSubIndex]);
        this.apqSubscriptionModifiedRow.loginid = e.value ? e.value.toLowerCase() : '';
        this.getLoginIdAdditionalValues(e.value.toLowerCase());
    }

    getSubscriptionIdentifiers () {
        this.subscriptionIdentifiers = [];
        let params: SubscriptionIdentifierListRequestDTO = {
            "subscriptionIdent": null,
            "subscriptionDesc":  null,
            "rStatus":           'A',
            "businessUnit":      this.userData.businessUnit,
            "includeChild":      false
        };
        return this.apqSubscriptionService.getSubscriptionIdentifierList(params).subscribe(data => {
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.subscriptionIdentifiers = data.subscriptionIdentifierList;
            }
        });
    }

    openLoginIdFindForm (rowIndex: number) {
        if (!this.apqSubscriptionModified || this.currentGridResults[rowIndex].apqSubscriptionRelationPk == this.apqSubscriptionModifiedRow.apqSubscriptionRelationPk) {
           if(this.loginIdFindFormLoaded) {
                this.loginIdRowIndex = rowIndex;
                let supplierRestObj = getRestrictSupplierParamInfoObj(this, this.parentInfo.supplier, this.parentInfo.siteCode, this.parentInfo.supplierRestricted, true, true);
                this.loginFindForm.showFindForm(supplierRestObj, false)
            } else {
                this.findFormClickedRowIndex = rowIndex;
                this.loginIdFindFormLoaded = true;
            }
        }
    }

    loginIdFindFormGridClickOK (rows) {
        this.setLoginIdAdditionalValues(rows, this.loginIdRowIndex);
    }

    getLoginIdAdditionalValues(loginId) {
        if (!(this.loginIdRecords && this.loginIdRecords.length > 0)) {
            let params: FindFormLoginIdRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "loginId": loginId
            };
            this.angularDataService.getLoginIdList(params).subscribe(data =>{
                if (data.body.message) {
                    this.showMessageBox(data.body.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.body.loginIdList) {
                    this.loginIdRecords = data.body.loginIdList;
                    this.setLoginIdAdditionalValues(this.loginIdRecords.filter(item => item.loginId == loginId), this.currentApqSubIndex);
                }
            });
        } else {
            this.setLoginIdAdditionalValues(this.loginIdRecords.filter(item => item.loginId == loginId), this.currentApqSubIndex);
        }
    }

    setLoginIdAdditionalValues(rows, rowIndex) {
        if (rows.length > 0) {
            let dataGrid = this.apqSubscriptionGrid.getGridInstance();
            let data = dataGrid.getKeyByRowIndex(rowIndex);
            let index = this.apqSubscriptionGridData.findIndex(row => row.apqSubscriptionRelationPk === data.apqSubscriptionRelationPk);
            if (!this.apqSubscriptionModifiedRow) {
                this.apqSubscriptionModified = true;
                this.apqSubscriptionModifiedRow = this.apqSubscriptionGridData[index];
                if (!this.apqSubscriptionSavedRow) {
                    this.apqSubscriptionSavedRow = lodash.cloneDeep(this.apqSubscriptionGridData[index]);
                }
            }
            this.apqSubscriptionGridData[index].loginid = rows[0].loginId;
            this.apqSubscriptionGridData[index].email = rows[0].email;
            this.apqSubscriptionGridData[index].phone = rows[0].phone;
            this.apqSubscriptionGridData[index].phoneExtension = rows[0].phoneExtension;
            this.apqSubscriptionGridData[index].deptNum = rows[0].deptNum;
            this.apqSubscriptionGridData[index].lastName = rows[0].lastName;
            this.apqSubscriptionGridData[index].firstName = rows[0].firstName;
            this.apqSubscriptionGridData[index].personnelTitle = rows[0].personnelTitle;
            this.apqSubscriptionGridData[index].deptName = rows[0].departmentName;
        }
    }

    allowPrev() {
        return ( this.currentGridResults && !this.apqSubscriptionModified && this.currentApqSubIndex != -1
            && this.currentApqSubIndex > 0 );
    }

    allowNext() {
        return ( this.currentGridResults && !this.apqSubscriptionModified && this.currentApqSubIndex != -1
            && this.currentApqSubIndex < ( this.currentGridResults.length - 1 ) );
    }

    prevRecord () {
        this.navigateApqSubRecord ( -1 );
    }

    nextRecord () {
        this.navigateApqSubRecord ( 1 );
    }

    firstRecord () {
        this.navigateApqSubRecord ( 0 );
    }

    lastRecord () {
        this.navigateApqSubRecord( this.currentGridResults.length );
    }

    navigateApqSubRecord ( indexMove ) {
        if ( this.currentGridResults ) {
            if ( indexMove == 0 ) {
                this.selectApqSubGridRow( 0 );
            } else if ( indexMove >= this.currentGridResults.length - 1 ) {
                this.selectApqSubGridRow( this.currentGridResults.length - 1 );
            } else {
                this.selectApqSubGridRow( this.currentApqSubIndex + indexMove );
            }
        }
    }

    selectApqSubGridRow(index) {
        let dataGrid = this.apqSubscriptionGrid.getGridInstance();
        dataGrid.selectRowsByIndexes([index]);
        this.currentApqSubIndex = index;
    }

    canCreateApqSubscription() {
        if (!this.apqSubscriptionModified) {
            if (this.parentInfo.allowSubscribeAllLogin != 'T') {
                for (let row of this.apqSubscriptionGridData) {
                    if (this.userData.loginId === row.loginid) {
                        return false;
                    }
                }
            }
            return true;
        }
        return false;
    }

    canDeleteApqSubscription() {
        if (!this.apqSubscriptionModified && this.apqSubscriptionGrid) {
            let dataGrid = this.apqSubscriptionGrid.getGridInstance();
            if (dataGrid) {
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length > 0 && this.parentInfo.allowSubscribeAllLogin != 'T') {
                    let index = dataGrid.getRowIndexByKey(keys[0]);
                    let row = this.currentGridResults[index];
                    return row && row.loginid === this.userData.loginId;
                }
                return keys.length > 0;
            }
        }
        return false;
    }

    canSaveApqSubscription () {
        return this.apqSubscriptionModified && this.apqSubscriptionModifiedRow.loginid;
    }

    canCancelApqSubscription () {
        return this.apqSubscriptionModified;
    }

    createApqSubscription() {
        let dataGrid = this.apqSubscriptionGrid.getGridInstance();
        let apqSubscription = {
            "apqsn":                     this.parentInfo.apqsn,
            "subscriptionIdent":         '',
            "loginid":                   this.parentInfo.allowSubscribeAllLogin != 'T' ? this.userData.loginId : '',
            "firstName":                 '',
            "lastName":                  '',
            "deptNum":                   '',
            "deptName":                  '',
            "personnelTitle":            '',
            "phone":                     '',
            "phoneExtension":            '',
            "email":                     '',
            "dateModified":              null,
            "whoModified":               '',
            "apqSubscriptionRelationPk": 0,
            "businessUnit":              this.userData.businessUnit
        };
        this.apqSubscriptionGridData.push(apqSubscription);
        this.currentGridResults.push(apqSubscription);
        this.apqSubscriptionModified = true;
        this.apqSubscriptionModifiedRow = apqSubscription;
        this.apqSubscriptionSavedRow = null;
        dataGrid.refresh();
        this.currentApqSubIndex = this.currentGridResults.findIndex(row => row.apqSubscriptionRelationPk === 0);
        setTimeout(() => {
            dataGrid.selectRows(dataGrid.getKeyByRowIndex(this.currentGridResults.length - 1), false);
            if (this.parentInfo.allowSubscribeAllLogin != 'T') {
                this.getLoginIdAdditionalValues(apqSubscription.loginid);
            }
        }, 200);
    }

    saveApqSubscription() {
        let params = {
            "apqSubscriptionRelation": this.apqSubscriptionModifiedRow,
            "isNew":                   this.apqSubscriptionModifiedRow.apqSubscriptionRelationPk === 0,
            "businessUnit":            this.userData.businessUnit
        };
        return this.apqSubscriptionService.updateSaveApqSubscriptionRelation(params).subscribe(data => {
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                return false;
            } else {
                if (data.apqSubscriptionRelation) {
                    let index = this.apqSubscriptionGridData.findIndex(item => item.loginid === this.apqSubscriptionModifiedRow.loginid);
                    if (index != -1) {
                        this.apqSubscriptionGridData[index] = data.apqSubscriptionRelation;
                    }
                    this.currentGridResults[this.currentApqSubIndex] = data.apqSubscriptionRelation;
                    this.apqSubscriptionModified = false;
                    this.apqSubscriptionModifiedRow = null;
                    this.apqSubscriptionSavedRow = null;
                }
                return true;
            }
        });
    }

    deleteApqSubscription() {
        let dataGrid = this.apqSubscriptionGrid.getGridInstance();
        let keys = dataGrid.getSelectedRowKeys();
        if (keys.length > 0) {
            let rowIndex = dataGrid.getRowIndexByKey(keys[0]);
            let row = this.currentGridResults[rowIndex];
            let params: ApqSubscriptionDeleteRequestDTO = {
                "apqsn":        row.apqsn,
                "loginId":      row.loginid,
                "businessUnit": row.businessUnit
            };
            this.apqSubscriptionService.deleteApqSubscriptionRelation(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let index = this.apqSubscriptionGridData.findIndex(item => item.apqSubscriptionRelationPk === row.apqSubscriptionRelationPk);
                    if (index != -1) {
                        this.apqSubscriptionGridData.splice(index, 1);
                    }
                    this.currentGridResults.splice(rowIndex, 1);
                }
            });
        }
    }

    cancelApqSubscriptionChanges () {
        if (this.apqSubscriptionModifiedRow.apqSubscriptionRelationPk === 0) {
            this.apqSubscriptionGridData.splice(this.apqSubscriptionGridData.length - 1, 1);
            this.currentGridResults.splice(this.apqSubscriptionGridData.length - 1, 1);
            this.currentApqSubIndex = -1;
        } else if (this.apqSubscriptionSavedRow) {
            let index = this.apqSubscriptionGridData.findIndex(item => item.apqSubscriptionRelationPk === this.apqSubscriptionModifiedRow.apqSubscriptionRelationPk);
            if (index != -1) {
                this.apqSubscriptionGridData[index] = this.apqSubscriptionSavedRow;
            }
            this.currentGridResults[this.currentApqSubIndex] = this.apqSubscriptionSavedRow;
        }
        this.apqSubscriptionModified = false;
        this.apqSubscriptionModifiedRow = null;
        this.apqSubscriptionSavedRow = null;
    }

    showMessageBox(message, option) {
        this.messageDialogBoxService.show(getVariMessage(this.vari, message), option);
    }

    apqSubscriptionClickOk() {
        if (this.apqSubscriptionModified) {
            this.messageDialogBoxService.show(getVariMessage(this.vari, "SAVE_DATA_WARNING"), this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            hideModal('#apqSubscriptionModal')
        }
    }
    
    openApqSubscriptionPrompt(params: ApqSubscriptionParentInfo) {
        this.parentInfo = params;
        this.configure();
        showModal('#apqSubscriptionModal');
    }
}