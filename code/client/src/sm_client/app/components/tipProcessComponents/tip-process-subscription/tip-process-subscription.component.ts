import { Component, Input, OnInit, ViewChild, input } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import DataSource from "devextreme/data/data_source";
import * as lodash from 'lodash';
import  { Enums } from "src/sm_client/app/components/common/enums-angular";;
import MessageDialogBoxService from "../../messageDialogBox/messageDialogBox.service";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { ColumnEditCellTemplateData } from "devextreme/ui/data_grid";
import { ValueChangedEvent } from "devextreme/ui/text_box";
import { TipGridColumn, TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { LoginIdFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { DxTextBoxModule } from "devextreme-angular";
import { getRestrictSupplierParamInfoObj, getVariMessage } from "src/sm_client/app/utils/tipUtils";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { GSubscriptionIdent } from "src/sm_client/app/common/dataservice/domain/gSubscriptionIdent.model";
import { SubscriptionIdentifierListRequestDTO } from "src/sm_client/app/common/dataservice/dto/subscriptionIdentifierListRequestDTO.model";
import { FindFormLoginIdRequestDTO } from "src/sm_client/app/common/dataservice/dto/findFormLoginIdRequestDTO.model";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { SubscriptionRelationRecord, TipProcessSubscriptionDataSource } from "./tip-process-subscription-data-source";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { listNullOrEmpty } from "src/sm_client/app/utils/listUtils";
 
export type SubscriptionParentInfo = {
    siteCode?: any;
    supplier?: any;
    supplierRestricted?: any;
    allowSubscribeAllLogin?: string;
    allowSubscribeOwnLogin?: string;
}
@Component({
    selector: "tip-process-subscription",
    templateUrl: './tip-process-subscription.component.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GridComponent,
        LoginIdFindFormComponent,
        DxTextBoxModule
    ]
})
export class TipProcessSubscriptionComponent implements OnInit {
    lang = input<any>();
    @Input() headerTitle: string;
    @Input() gridContainer: string;
    @Input() gridGenericName: string;
    @Input() loginIdFieldName: string = 'loginid';
    @Input() dataSource: TipProcessSubscriptionDataSource<SubscriptionRelationRecord, SubscriptionParentInfo>;
    enums = new Enums();
    processSubscriptionGridHelper: GridHelper
    userData: any;
    processSubscriptionGridData: SubscriptionRelationRecord[];
    currentGridResults: SubscriptionRelationRecord[];
    currentSubscriptionIndex: number;
    sortOptions: any;
    filter: any;
    mapSource: any;
    modified: boolean;
    modifiedRow: SubscriptionRelationRecord;
    savedRow: SubscriptionRelationRecord;
    firstLoad: boolean;
    processSubscriptionGridConfig: TipGridConfig<SubscriptionRelationRecord>;
    parentInfo: SubscriptionParentInfo;
    subscriptionIdentifiers: GSubscriptionIdent[];
    processSubscriptionGrid: GridComponent;
    @ViewChild(GridComponent) set subscriptionGridInit(element: GridComponent) {
        this.processSubscriptionGrid = element;
    }
    loginFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    @ViewChild(LoginIdFindFormComponent) set loginFindFormInit(e: LoginIdFindFormComponent) {
        this.loginFindForm.componentSetter(e);
    };
    loginIdRowIndex: any;
    loginIdRecords: any[];
    subscriptionIdentifierLoaded: Promise<void>;
    constructor(private messageDialogBoxService: MessageDialogBoxService,
        private angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
    }

    ngOnInit(): void {
        this.subscriptionIdentifierLoaded = this.getSubscriptionIdentifiers();
    }

    setGridHelper() {
        if(this.processSubscriptionGrid && !this.processSubscriptionGridHelper) {
            this.processSubscriptionGridHelper = new GridHelper(this.angularDataService,
                this.gridContainer, this.gridGenericName,
                this.processSubscriptionGrid.getGridInstance());
        }
    }

    configure() {
        this.processSubscriptionGridData = [];
        this.currentGridResults = [];
        this.currentSubscriptionIndex = -1;
        this.sortOptions = null;
        this.filter = null;
        this.mapSource = null;
        this.modified = false;
        this.modifiedRow = null;
        this.savedRow = null;
        this.firstLoad = true;
        if (this.processSubscriptionGrid) {
            this.setGridHelper();
            this.processSubscriptionGridConfig = this.getSubscriptionGridConfig();
            this.loadSubscriptionList();
        } else {
            this.subscriptionIdentifierLoaded.then(() => {
                this.loadSubscriptionList();
            });
        }
    }

    loadSubscriptionList() {
        this.dataSource
            .getSubscriptionList(this.userData.businessUnit, this.parentInfo)
            .then(data => {
                this.processSubscriptionGridData = data;
                this.mapSource = new DataSource({
                    "store":    lodash.cloneDeep(this.processSubscriptionGridData),
                    "paginate": false
                });
                this.currentGridResults = this.mapSource.store()._array;
                if(this.processSubscriptionGrid) {
                    // repaint() recalculates dimensions (hidden container fix) and reloads data.
                    setTimeout(() => {
                        this.processSubscriptionGrid.getGridInstance().repaint();
                    }, 100);
                }
            })
            .catch(message => this.showMessageBox(message, this.enums.MESSAGE_DIALOG_BOX.OK));
    }

    getSubscriptionGridColumns ( lang: any, subscriptionIdentList = [] ) {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": this.loginIdFieldName,
                "caption":   lang.LOGIN_ID,
                "cellTemplate": 'loginViewTemplate',
                "editCellTemplate": 'loginEditTemplate'
            },
            {
                "alignment": 'center',
                "dataField": 'subscriptionIdent',
                "caption":   lang.SUBSCRIPTION_IDENTIFIER,
                "lookup": {
                    dataSource: subscriptionIdentList,
                    valueExpr: 'subscriptionIdent',
                    displayExpr: 'subscriptionIdent'
                }
            },
            {
                "alignment":    'center',
                "dataField":    'firstName',
                "caption":      lang.FIRST_NAME,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'lastName',
                "caption":      lang.LAST_NAME,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'deptNum',
                "caption":      lang.DEPARTMENT_NUMBER,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'deptName',
                "caption":      lang.DEPARTMENT_NAME,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'phone',
                "caption":      lang.PHONE,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'phoneExtension',
                "caption":      lang.PHONE_EXTENSION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'email',
                "caption":      lang.EMAIL,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'personnelTitle',
                "caption":      lang.TITLE_OCCUPATION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "dataType":     'date',
                "caption":      lang.DATE_REVISED,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang.REVISED_BY,
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }

    getSubscriptionGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridContainer);
        gridConfig.columns = this.getSubscriptionGridColumns( this.lang(), this.subscriptionIdentifiers );
        if(this.dataSource) {
            gridConfig.columns = this.dataSource.processColumns(gridConfig.columns);
        }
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
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            superOnContentReady( e );
            if (this.processSubscriptionGridData && this.processSubscriptionGridData.length > 0) {
                if (this.firstLoad) {
                    let keys = e.component.getSelectedRowKeys();
                    if (keys.length == 0) {
                        e.component.selectRowsByIndexes([0]);
                        this.currentSubscriptionIndex = 0;
                    } else {
                        this.currentSubscriptionIndex = this.currentGridResults.findIndex(item => this.dataSource.areSameRecord(item, keys[0]));
                    }
                    this.firstLoad = false;
                }
                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = e.component.getDataSource() ? e.component.getDataSource().sort() : null;
                if (GridHelper.isNewFilterOrSortApplied(this.filter, newFilter, this.sortOptions, newSortOptions)) {
                    this.sortOptions = newSortOptions;
                    this.filter = newFilter;
                    if (this.mapSource) {
                        this.mapSource.filter(this.filter ? this.filter : null);
                        this.mapSource.sort(this.sortOptions ? this.sortOptions : null);
                        let lastSelectedRow = null;
                        if (this.currentSubscriptionIndex != -1) {
                            lastSelectedRow = this.currentGridResults[this.currentSubscriptionIndex];
                        }
                        this.currentGridResults = this.mapSource.store() ? this.mapSource.store()._array : [];
                        if (newFilter || newSortOptions) {
                            this.mapSource.load()
                                .done( (items) => {
                                    // TODO: Fix hlog usage - $log.info('My filtered datasource', items);
                                    this.currentGridResults = items;
                                    if (lastSelectedRow) {
                                        this.currentSubscriptionIndex = this.currentGridResults.findIndex(row => this.dataSource.areSameRecord(row, lastSelectedRow));
                                    }
                                });
                        }
                    }
                }
            }
        };

        gridConfig.onRowUpdated = (e) => {
            e.component.byKey(e.key).then(data => {
                this.modified = true;
                this.modifiedRow = data;
            });
        };

        gridConfig.onEditorPreparing = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditorPreparing', e);
            if (e.parentType === 'dataRow') {
                if ( this.modified && !this.dataSource.areSameRecord(e.row.data, this.modifiedRow) ) {
                    e.editorOptions.disabled = true;
                } else if (e.dataField === this.loginIdFieldName) {
                    if (this.parentInfo.allowSubscribeAllLogin != 'T') {
                        e.editorOptions.disabled = true;
                    } else {
                        e.editorOptions.disabled = false;
                    }
                } else if (e.dataField === 'subscriptionIdent') {
                    e.editorOptions.disabled = !this.allowEditingSubscriptionIdent();
                    e.editorOptions.maxLength = 30;
                    e.editorOptions.onValueChanged = (args) => {
                        // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                        e.row.data['subscriptionIdent'] = args.value;
                        if (!this.modified && !this.savedRow) {
                            this.savedRow = lodash.cloneDeep(e.row.data);
                        }
                        this.modified = true;
                        this.modifiedRow = e.row.data;
                    };
                } else {
                    e.editorOptions.disabled = false;
                }
            }
        };

        gridConfig.onEditingStart = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditingStart', e);
            let index = this.currentGridResults.findIndex(row => this.dataSource.areSameRecord(e.data, row));
            if (index != this.currentSubscriptionIndex) {
                e.cancel = true;
            }
        };

        gridConfig.onSelectionChanged = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onSelectionChanged', e );
            if (this.modified === false) {
                if (!listNullOrEmpty(e.selectedRowsData)) {
                    this.currentSubscriptionIndex = this.currentGridResults.findIndex(row => this.dataSource.areSameRecord(e.selectedRowsData[0], row));
                } else {
                    e.component.selectRowsByIndexes([0]);
                }
            } else {
                e.component.selectRowsByIndexes([this.currentSubscriptionIndex]);
            }
        };

        gridConfig.onCellClick = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onCellClick', e );
            if (this.modified === false) {
                let index = this.currentGridResults.findIndex(row => this.dataSource.areSameRecord(e.data, row));
                this.savedRow = lodash.cloneDeep(e.data);
                if (index > -1) {
                    this.currentSubscriptionIndex = index;
                }
                e.component.selectRowsByIndexes([this.currentSubscriptionIndex]);
            }
        };

        gridConfig.stateStoring = this.processSubscriptionGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.processSubscriptionGridHelper.getToolBarConfig(gridConfig.columns)
        return gridConfig;
    }

    allowEditingSubscriptionIdent(): boolean {
        if(this.currentGridResults.length > 0) {
            return !(this.parentInfo.allowSubscribeAllLogin != 'T' && this.currentGridResults[this.currentSubscriptionIndex].loginid != this.userData.loginId);
        } else {
            return true;
        }
    }

    onLoginCellValueChanged(options: ColumnEditCellTemplateData, e: ValueChangedEvent) {
        options.setValue(e.value ? e.value.toLowerCase() : '');
        this.modified = true;
        this.modifiedRow = lodash.cloneDeep(this.currentGridResults[this.currentSubscriptionIndex]);
        this.modifiedRow[this.loginIdFieldName] = e.value ? e.value.toLowerCase() : '';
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
        return firstValueFrom(this.angularDataService.getSubscriptionIdentsForCodeMaintenance(params))
            .then(result => result.body)
            .then(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.subscriptionIdentifiers = data.subscriptionIdentifierList;
                }
            });
    }

    openLoginIdFindForm (rowIndex: number) {
        if (!this.modified || this.dataSource.areSameRecord(this.currentGridResults[rowIndex], this.modifiedRow)) {
            this.loginIdRowIndex = rowIndex;
            let supplierRestObj = getRestrictSupplierParamInfoObj(this.parentInfo.supplier, this.parentInfo.siteCode, this.parentInfo.supplierRestricted, true, true);
            this.loginFindForm.loadComponent()
                .then( component => {
                    component.showFindForm(supplierRestObj, false)
                })
        }
    }

    loginIdFindFormGridClickOK (rows) {
        this.setLoginIdAdditionalValues(rows, this.loginIdRowIndex);
    }

    getLoginIdAdditionalValues(loginId) {
        let params: FindFormLoginIdRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "loginId": loginId
        };
        this.angularDataService.getLoginIdList(params).subscribe(data =>{
            if (data.body.message) {
                this.showMessageBox(data.body.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.body.loginIdList) {
                this.loginIdRecords = data.body.loginIdList;
                this.setLoginIdAdditionalValues(this.loginIdRecords.filter(item => item.loginId == loginId), this.currentSubscriptionIndex);
            }
        });
    }

    setLoginIdAdditionalValues(rows, rowIndex) {
        if (rows.length > 0) {
            let dataGrid = this.processSubscriptionGrid.getGridInstance();
            let data = dataGrid.getKeyByRowIndex(rowIndex);
            let index = this.processSubscriptionGridData.findIndex(row => this.dataSource.areSameRecord(row, data));
    
            this.modified = true;
            this.modifiedRow = this.processSubscriptionGridData[index];
            if (!this.savedRow) {
                this.savedRow = lodash.cloneDeep(this.processSubscriptionGridData[index]);
            }
            this.processSubscriptionGridData[index][this.loginIdFieldName] = rows[0].loginId;
            this.processSubscriptionGridData[index].email = rows[0].email;
            this.processSubscriptionGridData[index].phone = rows[0].phone;
            this.processSubscriptionGridData[index].phoneExtension = rows[0].phoneExtension;
            this.processSubscriptionGridData[index].deptNum = rows[0].deptNum;
            this.processSubscriptionGridData[index].lastName = rows[0].lastName;
            this.processSubscriptionGridData[index].firstName = rows[0].firstName;
            this.processSubscriptionGridData[index].personnelTitle = rows[0].personnelTitle;
            this.processSubscriptionGridData[index].deptName = rows[0].departmentName;
        }
    }

    allowPrev() {
        return ( this.currentGridResults && !this.modified && this.currentSubscriptionIndex != -1
            && this.currentSubscriptionIndex > 0 );
    }

    allowNext() {
        return ( this.currentGridResults && !this.modified && this.currentSubscriptionIndex != -1
            && this.currentSubscriptionIndex < ( this.currentGridResults.length - 1 ) );
    }

    prevRecord () {
        this.navigateSubscriptionRecord ( -1 );
    }

    nextRecord () {
        this.navigateSubscriptionRecord ( 1 );
    }

    firstRecord () {
        this.navigateSubscriptionRecord ( 0 );
    }

    lastRecord () {
        this.navigateSubscriptionRecord( this.currentGridResults.length );
    }

    navigateSubscriptionRecord ( indexMove ) {
        if ( this.currentGridResults ) {
            if ( indexMove == 0 ) {
                this.selectSubscriptionGridRow( 0 );
            } else if ( indexMove >= this.currentGridResults.length - 1 ) {
                this.selectSubscriptionGridRow( this.currentGridResults.length - 1 );
            } else {
                this.selectSubscriptionGridRow( this.currentSubscriptionIndex + indexMove );
            }
        }
    }

    selectSubscriptionGridRow(index) {
        let dataGrid = this.processSubscriptionGrid.getGridInstance();
        dataGrid.selectRowsByIndexes([index]);
        this.currentSubscriptionIndex = index;
    }

    canCreateSubscription() {
        if (!this.modified) {
            if (this.parentInfo.allowSubscribeAllLogin != 'T') {
                for (let row of this.processSubscriptionGridData) {
                    if (this.userData.loginId === row[this.loginIdFieldName]) {
                        return false;
                    }
                }
            }
            return true;
        }
        return false;
    }

    canDeleteSubscription() {
        if (!this.modified && this.processSubscriptionGrid) {
            let dataGrid = this.processSubscriptionGrid.getGridInstance();
            if (dataGrid) {
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length > 0 && this.parentInfo.allowSubscribeAllLogin != 'T') {
                    let index = dataGrid.getRowIndexByKey(keys[0]);
                    let row = this.currentGridResults[index];
                    return row && row[this.loginIdFieldName] === this.userData.loginId;
                }
                return keys.length > 0;
            }
        }
        return false;
    }

    canSaveSubscription () {
        return this.modified && this.modifiedRow[this.loginIdFieldName];
    }

    canCancelSubscription () {
        return this.modified;
    }

    createSubscription() {
        let dataGrid = this.processSubscriptionGrid.getGridInstance();
        let newSubscriptionRecord: SubscriptionRelationRecord = {
            "subscriptionIdent":         '',
            "loginid":                   this.parentInfo.allowSubscribeAllLogin != 'T' ? this.userData.loginId : '',
            "loginId":                   this.parentInfo.allowSubscribeAllLogin != 'T' ? this.userData.loginId : '',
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
            "businessUnit":              this.userData.businessUnit
        };

        newSubscriptionRecord = this.dataSource.processNewSubscriptionRecord(newSubscriptionRecord, this.parentInfo);
        this.dataSource.setPrimaryKey(newSubscriptionRecord, 0);
        this.processSubscriptionGridData.push(newSubscriptionRecord);
        this.currentGridResults.push(newSubscriptionRecord);
        this.modified = true;
        this.modifiedRow = newSubscriptionRecord;
        this.savedRow = null;
        dataGrid.refresh();
        this.currentSubscriptionIndex = this.currentGridResults.findIndex(row => this.dataSource.getPrimaryKey(row) === 0);
        setTimeout(() => {
            dataGrid.selectRows(dataGrid.getKeyByRowIndex(this.currentGridResults.length - 1), false);
            if (this.parentInfo.allowSubscribeAllLogin != 'T') {
                this.getLoginIdAdditionalValues(newSubscriptionRecord[this.loginIdFieldName]);
            }
        }, 200);
    }

    saveSubscription() {
        this.dataSource
            .updateSaveSubscriptionRelation(
                this.modifiedRow,
                this.dataSource.getPrimaryKey(this.modifiedRow) == 0,
                this.userData.businessUnit)
            .then(data => {
                if (data) {
                    let index = this.processSubscriptionGridData.findIndex(item => item[this.loginIdFieldName] === this.modifiedRow[this.loginIdFieldName]);
                    if (index != -1) {
                        this.processSubscriptionGridData[index] = data;
                    }
                    this.currentGridResults[this.currentSubscriptionIndex] = data;
                    this.modified = false;
                    this.modifiedRow = null;
                    this.savedRow = null;
                }
            })
            .catch(message => this.showMessageBox(message, this.enums.MESSAGE_DIALOG_BOX.OK));
    }

    deleteSubscription() {
        let dataGrid = this.processSubscriptionGrid.getGridInstance();
        let keys = dataGrid.getSelectedRowKeys();
        if (keys.length > 0) {
            const rowIndex = dataGrid.getRowIndexByKey(keys[0]);
            const row = this.currentGridResults[rowIndex];
            this.dataSource.deleteSubscriptionRelation(row)
                .then(() => {
                    let index = this.processSubscriptionGridData.findIndex(item => this.dataSource.areSameRecord(row, item));
                    if (index != -1) {
                        this.processSubscriptionGridData.splice(index, 1);
                    }
                    this.currentGridResults.splice(rowIndex, 1);
                })
                .catch(message => this.showMessageBox(message, this.enums.MESSAGE_DIALOG_BOX.OK));
        }
    }

    cancelSubscriptionChanges () {
        if (this.dataSource.getPrimaryKey(this.modifiedRow) === 0) {
            this.processSubscriptionGridData.splice(this.processSubscriptionGridData.length - 1, 1);
            this.currentGridResults.splice(this.processSubscriptionGridData.length - 1, 1);
            this.currentSubscriptionIndex = -1;
        } else if (this.savedRow) {
            let index = this.processSubscriptionGridData.findIndex(item => this.dataSource.areSameRecord(item, this.modifiedRow));
            if (index != -1) {
                this.processSubscriptionGridData[index] = this.savedRow;
            }
            this.currentGridResults[this.currentSubscriptionIndex] = this.savedRow;
        }
        this.modified = false;
        this.modifiedRow = null;
        this.savedRow = null;
    }

    showMessageBox(message, option) {
        this.messageDialogBoxService.show(getVariMessage(this.lang(), message), option);
    }

    subscriptionClickOk() {
        if (this.modified) {
            this.messageDialogBoxService.show(getVariMessage(this.lang(), "SAVE_DATA_WARNING"), this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            hideModal('#processSubscriptionModal')
        }
    }
    
    openSubscriptionPrompt(params: SubscriptionParentInfo) {
        this.parentInfo = params;
        this.configure();
        // repaint() after modal animation completes fixes DxDataGrid dimensions rendered inside a hidden container.
        $('#processSubscriptionModal').one('shown.bs.modal', () => {
            this.processSubscriptionGrid?.getGridInstance()?.repaint();
        });
        showModal('#processSubscriptionModal');
    }
}// Missing CommonModule export
