import {AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {CustomerMasterDomain} from '../customerMaster.domain';
import {CustomerMasterCommonController} from "../customerMasterCommon.controller";
import $log from "hlog";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import {CustomerMasterPartNumberService} from "./customerMasterPartNumber.service";
import {DOMAIN_EVENT_TYPES, GRID_CONTAINERS_GENERIC_NAMES} from "../../../common/enums-angular";
import lodash, {isEqual} from 'lodash';
import {hideModal, showModal} from "../../../../utils/htmlComponentUtils";
import {ItemMasterRequestDTO} from "src/sm_client/app/common/dataservice/dto/itemMasterRequestDTO.model";
import {CustomerMasterSavePartNumberRelRequestDTO} from "src/sm_client/app/common/dataservice/dto/customerMasterSavePartNumberRelRequestDTO.model";
import {CustomerMasterDeletePartNumberRelRequestDTO} from "src/sm_client/app/common/dataservice/dto/customerMasterDeletePartNumberRelRequestDTO.model";
import {GridHelper} from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import {TipGridConfig} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import {GridComponent, gridDoubleClick} from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import {SerialNumberRangeRequestDTO} from "src/sm_client/app/common/dataservice/dto/serialNumberRangeRequestDTO.model";
import {LazyLoadedChildHelper} from "../../../../sharedTools/LazyLoadedChildHelper";
import {PartNumberFindFormComponent} from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import {PartFamilyFindFormComponent} from "src/sm_client/app/components/common/findFormAngular/partFamilyFindForm/partFamilyFindForm.component";
import {CustomerPartNumberRelDTO} from "src/sm_client/app/common/dataservice/dto/customerPartNumberRelDTO.model";
import {isObjectNullOrEmpty} from "src/sm_client/app/utils/objectUtils";
import {ItemMasterDTO} from "src/sm_client/app/common/dataservice/dto/itemMasterDTO.model";
import { listNullOrEmpty } from 'src/sm_client/app/utils/listUtils';
import { Router } from '@angular/router';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';

@Component({
    selector: 'customer-master-part-number-relation',
    templateUrl: './customerMasterPartNumber.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GridComponent,
        PartNumberFindFormComponent,
        PartFamilyFindFormComponent,
        TipAttributeDirectivesModule,
        TipTrimSpaceModule
    ]
})
export class CustomerMasterPartNumber extends CustomerMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    domain: CustomerMasterDomain;
    messageDialogBoxService: MessageDialogBoxService;
    customerMasterPartNumberService: CustomerMasterPartNumberService;

    dispData: { [key: string]: any; };
    dataEdited: boolean;
    accessType: string;
    curPart: ItemMasterDTO;
    curFamily: ItemMasterDTO;
    selectedPartNumberIndex: number;
    selectedPartNumber: CustomerPartNumberRelDTO;
    partNumberDataObj: CustomerPartNumberRelDTO[];
    currentScreenViewOnly: boolean;
    cancelling: boolean;
    relationNewRecord: boolean;
    gridListContainer: string;
    gridListGenericName: string;
    gridHelper: GridHelper;
    gridListConfig: TipGridConfig<CustomerPartNumberRelDTO>;

    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    partFamilyFindForm = new LazyLoadedChildHelper<PartFamilyFindFormComponent>();

    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(e: PartNumberFindFormComponent) {
        this.partNumberFindForm.componentSetter(e);
    }
    @ViewChild(PartFamilyFindFormComponent) set partFamilyFindFormInit(e: PartFamilyFindFormComponent) {
        this.partFamilyFindForm.componentSetter(e);
    }
    @ViewChild(GridComponent) dataGrid: GridComponent;

    @ViewChild('custPartSerialForm', { static: false }) custPartInfoElement: ElementRef;

    constructor(customerMasterPartNumberService: CustomerMasterPartNumberService, customerMasterDomain: CustomerMasterDomain, tipSharedService: TipSharedService, router: Router) {
        super("customerMasterPartNumber", customerMasterDomain, tipSharedService, router);
        this.customerMasterPartNumberService = customerMasterPartNumberService;
        this.domain = customerMasterDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit();
        this.dataEdited = false;
        this.partNumberDataObj = [];
        this.dispData = {};
        this.accessType = this.userData.menuAccessMap.MDtsGCustPartRel964.accessType;
        this.gridListContainer = GRID_CONTAINERS_GENERIC_NAMES.CUSTOMER_MASTER_PART_NUMBER_RELATION_GRID_CONTAINER;
        this.gridListGenericName = GRID_CONTAINERS_GENERIC_NAMES.CUSTOMER_MASTER_PART_NUMBER_RELATION_GRID_GENERIC_NAME;
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.loadCustomerSiteData(false);
        });
        this.subscribeToEventQueueService(this.domain, "SET_CURRENT_SCREEN", () => {
            this.setScreenData();
        });
        this.setScreenData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() : void {
        this.setupGrid();
    }

    setupGrid() : void {
        this.gridHelper = new GridHelper(this.angularDataService, this.gridListContainer, this.gridListGenericName, this.dataGrid.getGridInstance());
        this.gridListConfig = this.getListGridConfigs();
    }

    partFamChanged() : void {
        this.dataChanged();
        if (this.dispData.partFamily) {
            this.dispData.startingSerialNumber = '';
            this.dispData.endingSerialNumber = '';
            this.dispData.lastSerialNumberUsed = '';
            this.dispData.patternNumber = '';
            this.dispData.serRo = true;
            this.checkPartFamily();
        } else {
            this.dispData.serRo = this.dispData.ro || false;
        }
    }

    autoGenChanged() : void {
        this.dataChanged();
        if (this.dispData.autoGenSerialNumber == 'O' || this.dispData.autoGenSerialNumber == 'R') {
            this.dispData.autoAssignSerial = 'F';
        } else if (this.dispData.autoGenSerialNumber == 'I') {
            this.dispData.autoAssignSerial = 'T';
        }
    }

    dataChanged() : void {
        this.dataEdited = true;
    }

    dispCustPartInfo(data) : void {
        showModal(this.custPartInfoElement.nativeElement);
        this.dispData = lodash.cloneDeep(data);
        if (this.dispData.businessUnit === this.userData.businessUnit) {
            this.dispData.ro = this.accessType != 'E';
        } else {
            this.dispData.ro = true;
        }
        this.dispData.serRo = (this.dispData.ro || this.dispData.partFamily);
        this.dispData.customerName = this.domain.currentSelectedRecord.customerName;
        if (!this.dispData.ro) {
            if (!this.curPart || this.curPart.partNumber != this.dispData.partNumber) {
                let params : ItemMasterRequestDTO = {
                    "businessUnit": this.userData.businessUnit,
                    "partNumber":   this.dispData.partNumber
                };
                let promise = this.getPart(params);
                promise.subscribe( data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                            // after OK actions
                            $( '#custPartNum' ).focus();
                        });
                    } else if (!data.itemMaster) {
                        let message = this.vari[0].INVALID_PN;
                        this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                            // after OK actions
                            $( '#custPartNum' ).focus();
                        });
                    } else {
                        this.curPart = data.itemMaster;
                    }
                });
            }
        }
    }

    setScreenData() : void {
        if (!listNullOrEmpty(this.domain.selectedCustomerPartRel)) {
            this.selectedPartNumberIndex = 0;
            this.selectedPartNumber = this.domain.selectedCustomerPartRel[this.selectedPartNumberIndex];
            this.partNumberDataObj = this.domain.selectedCustomerPartRel;
        } else {
            this.partNumberDataObj = [];
        }
        this.dataEdited = false;
        this.currentScreenViewOnly = this.isCurrentScreenViewOnly(this.accessType, "MDtsGCustPartRel964");
    }

    checkPart() : void {
        if (!this.dispData.partNumber || this.cancelling) {
            return;
        }
        this.dispData.partNumber = this.dispData.partNumber.toUpperCase();
        if (!this.curPart || this.curPart.partNumber != this.dispData.partNumber) {
            let params : ItemMasterRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "partNumber":   this.dispData.partNumber
            };
            let promise = this.getPart(params);
            promise.subscribe( data => {
                if (data.message) {
                    this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                        // after OK actions
                        setTimeout(() => {
							this.doFocus('custPartNum');
						}, 10);
                    });
                } else if (!data.itemMaster) {
                    let message = this.vari[0].INVALID_PN;
                    this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                        // after OK actions
                        setTimeout(() => {
							this.doFocus('custPartNum');
						}, 10);
                    });
                } else {
                    this.curPart = data.itemMaster;
                    this.setCurrentPartNumber();
                }
            });
        }
    }

    checkPartFamily() : void {
        $log.info("curFamily: ", this.curFamily);
        if (this.dispData.partFamily && (!this.curFamily || this.curFamily.partFamily != this.dispData.partFamily) ) {
            let params : ItemMasterRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "partNumber":   this.dispData.partFamily
            };
            let promise = this.getPart(params);
            promise.subscribe( data => {
                $log.info("checkPartFamily: ", data);
                if (data.message) {
                    this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                        // after OK actions
                        $( '#partFam' ).focus();
                    });
                } else if (!data.itemMaster) {
                    this.messageDialogBoxService.show("ENTER_VALID_PART_FAMILY", this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                        // after OK actions
                        $( '#partFam' ).focus();
                    });
                } else {
                    this.curFamily = data.itemMaster;
                }
            });
        }
    }

    getPart(params : ItemMasterRequestDTO) {
        return this.customerMasterPartNumberService.getItemMaster(params);
    }

    addPartNumber(): void {
        this.dispData = {};
        this.dispData.businessUnit = this.userData.businessUnit;
        this.dispData.customerNumber = this.domain.currentSelectedRecord.customerNumber;
        this.dispData.customerName = this.domain.currentSelectedRecord.customerName;
        this.dispData.autoAssignSerial = 'F';
        this.dispData.autoGenSerialNumber = 'O';
        this.dispData.serialNumberUniqueness = 'P';
        this.dispData.gCustomerPartsPk = 0;
        this.dataEdited = false;
        this.dispData.ro = (this.accessType != 'E');
        setTimeout(() => {
            showModal(this.custPartInfoElement.nativeElement);
        }, 0);
    }

    savePartNumberRel(): void {
        if (this.dispData.partNumber) {
            this.dispData.partNumber = this.dispData.partNumber.toUpperCase();
        }
        let params : CustomerMasterSavePartNumberRelRequestDTO = {
            "partNumberRel": this.dispData
        };
        this.customerMasterPartNumberService.saveUpdateCustomerPartRel(params).subscribe(data => {
            $log.info("saveUpdateCustomerPartRel result: ", data);
            if (data.message) {
                let warningMessage = data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.selectedCustomerPartRel =  data.customerPartNumberRel;
                this.setScreenData();
            }
        });
    }

    deletePartNumber(): void {
        let message = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteRelation();
            }
        });
    }

    deleteRelation(): void {
        let params : CustomerMasterDeletePartNumberRelRequestDTO = {
            "gcustomerPartsPk": this.selectedPartNumber.gcustomerPartsPk,
            "customerNumber":   this.selectedPartNumber.customerNumber,
            "businessUnit":     this.selectedPartNumber.businessUnit
        };
        this.customerMasterPartNumberService.deleteCustomerPartRel(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.partNumberDataObj.splice(this.selectedPartNumberIndex, 1);
                if (this.partNumberDataObj.length > 0) {
                    if (this.selectedPartNumberIndex == 0) {
                        this.selectedPartNumber = this.partNumberDataObj[this.selectedPartNumberIndex];
                    } else {
                        this.selectedPartNumberIndex--;
                        this.selectedPartNumber = this.partNumberDataObj[this.selectedPartNumberIndex];
                    }
                    this.changeSelectedRow();
                }
                this.domain.selectedCustomerPartRel =  data.customerPartNumberRel;
                this.partNumberDataObj = this.domain.selectedCustomerPartRel;
                this.dataGrid.getGridInstance().refresh();
            }
        });
    }

	isValidData(): boolean {
		const partExists = this.domain.selectedCustomerPartRel.some(data => data.partNumber == this.dispData.partNumber);
		if (partExists) {
			this.messageDialogBoxService.show(this.getVariMessage('DUPLICATE_PART_NUMBER_REL_EXIST'), this.enums.MESSAGE_DIALOG_BOX.OK);
			return false;
		}

		return true;
	}

    custPartSerialClickSave(): void {
        $log.info("custPartSerialClickSave: ", this.dispData);
        //validate
        if (!this.dispData.partNumber) {
            let message = this.vari[0].PART_NUMBER_REQUIRED;
            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                setTimeout(() => {
					this.doFocus('custPartNum');
				}, 10);
            });
            return;
        }
        if (this.dispData.autoGenSerialNumber != 'O') {
            if (!(this.dispData.partFamily || this.dispData.startingSerialNumber)) {
                let warningMessage = this.vari[0].ENTER_START_CUST_SN;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                    $( '#startSer' ).focus();
                });
                return;
            }
            if (!(this.dispData.partFamily || this.dispData.patternNumber)) {
                let warningMessage = this.vari[0].ENTER_SN_FORMAT;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                    $( '#patFormat' ).focus();
                });
                return;
            }
            if (this.dispData.partFamily) {
                if (this.curFamily && this.curFamily.partFamily == this.dispData.partFamily) {
                    this.doSave();
                } else {
                    let params : ItemMasterRequestDTO = {
                        "businessUnit": this.userData.businessUnit,
                        "partNumber":   this.dispData.partFamily
                    };
                    let promise = this.getPart(params);
                    promise.subscribe( data => {
                        if (data.message) {
                            let message = this.vari[0].ENTER_VALID_PART_FAMILY;
                            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                                // after OK actions
                                $( '#partFam' ).focus();
                            });
                        } else {
                            // valid -> save
                            this.curFamily = data.itemMaster;
                            this.doSave();
                        }
                    });
                }
            } else {
                // not part family, do other validations
                if ( this.userData.businessUnitObj.activateSnSpecialChars == "T" && this.curPart.allowSnSpecialChars != 'T' ) {
                    // check against forbidden characters
                    $log.info("special characters: ", this.userData.businessUnitObj.specialCharacters);
                    let regExp = this.regexFromCommaList( this.userData.businessUnitObj.specialCharacters );
                    if ( regExp.test( this.dispData.patternNumber ) ) {
                        let warntext = this.vari[0].INVALID_SPECIAL_CHARS;
                        let message = warntext.replace( "%1%", this.userData.businessUnitObj.specialCharacters );
                        this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                            $( '#patFormat' ).focus();
                        });
                        return;
                    }
                    if ( regExp.test( this.dispData.startingSerialNumber ) ) {
                        let warntext = this.vari[0].INVALID_SPECIAL_CHARS;
                        let message = warntext.replace( "%1%", this.userData.businessUnitObj.specialCharacters );
                        this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                            $( '#startSer' ).focus();
                        });
                        return;
                    }
                    if ( this.dispData.endingSerialNumber && regExp.test( this.dispData.endingSerialNumber ) ) {
                        let warntext = this.vari[0].INVALID_SPECIAL_CHARS;
                        let message = warntext.replace( "%1%", this.userData.businessUnitObj.specialCharacters );
                        this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                            // after OK actions
                            $( '#endSer' ).focus();
                        });
                        return;
                    }
                    if ( this.dispData.lastSerialNumberUsed && regExp.test( this.dispData.lastSerialNumberUsed ) ) {
                        let warntext = this.vari[0].INVALID_SPECIAL_CHARS;
                        let message = warntext.replace( "%1%", this.userData.businessUnitObj.specialCharacters );
                        this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                            // after OK actions
                            $( '#lastSer' ).focus();
                        });
                        return;
                    }
                } // end of special char check
                let promarr = [];
                if (this.dispData.patternNumber) {
                    // start ser
                    let params1 : SerialNumberRangeRequestDTO = {
                        "startingSerial": this.dispData.startingSerialNumber,
                        "serialPattern":  this.dispData.patternNumber
                    };
                    let p1 = this.customerMasterPartNumberService.getValidateSerialPattern(params1).subscribe(data =>{
                        if (data.message) {
                            this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                            Promise.reject();
                        } else if (data.messageText) {
                            this.messageDialogBoxService.show(data.messageText, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                                $( '#startSer' ).focus();
                            });
                            Promise.reject();
                        }
                    });
                    promarr.push(p1);

                    // end ser
                    if (this.dispData.endingSerialNumber) {
                        let params2 : SerialNumberRangeRequestDTO = {
                            "startingSerial": this.dispData.endingSerialNumber,
                            "serialPattern":  this.dispData.patternNumber
                        };
                        let p2 = this.customerMasterPartNumberService.getValidateSerialPattern(params2).subscribe(data =>{
                            if (data.message) {
                                this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                                Promise.reject();
                            } else if (data.messageText) {
                                this.messageDialogBoxService.show(data.messageText, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                                    $( '#endSer' ).focus();
                                });
                                Promise.reject();
                            }
                        });
                        promarr.push(p2);
                    }

                    // last ser
                    if (this.dispData.lastSerialNumberUsed) {
                        let params3 : SerialNumberRangeRequestDTO = {
                            "startingSerial": this.dispData.lastSerialNumberUsed,
                            "serialPattern":  this.dispData.patternNumber
                        };
                        let p3 = this.customerMasterPartNumberService.getValidateSerialPattern(params3).subscribe(data =>{
                            if (data.message) {
                                this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                                Promise.reject();;
                            } else if (data.messageText) {
                                this.messageDialogBoxService.show(data.messageText, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                                    $( '#endSer' ).focus();
                                });
                                Promise.reject();
                            }
                        });
                        promarr.push(p3);
                    }
                    Promise.all(promarr).then( () => {
                        this.doSave();
                    });
                }
            } // end of not part family checks
        } else {
            this.doSave();
        }
    }

    doSave(): void {
        if (this.isValidData()) {
			this.savePartNumberRel();
        	hideModal(this.custPartInfoElement.nativeElement);
		}
    }

    regexFromCommaList(str) {
        let slist = str.split(",");
        let pat = "";
        for (let i = 0; i < slist.length; i++) {
            let t = "";
            slist[i] = slist[i].trim();
            switch (slist[i]) {
                case '$':
                case '*':
                case '.':
                case '+':
                case '^':
                case '?':
                case '|':
                case '\\':
                case '(':
                case ')':
                case '/':
                    t = '\\' + slist[i];
                    break;
                default:
                    t = slist[i];
                    break;
            }
            pat = (pat ? pat + '|' : '') + t;
        }
        return new RegExp(pat);
    }

    setCancelling() : void {
        this.cancelling = true;
    }

    custPartSerialClickCancel() :void {
        hideModal(this.custPartInfoElement.nativeElement);
        this.dataEdited = false;
        this.curPart = {};
        this.dispData = {};
        this.cancelling = false;
    }

    getListGridConfigs() {
        let gridConfig = GridComponent.getGridDefaultConfig<CustomerPartNumberRelDTO>(this.gridListContainer);
        gridConfig.columns = this.customerMasterPartNumberService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.keyExpr = 'gcustomerPartsPk';
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            let lastSelectedRow = this.selectedPartNumber;
            let keys = e.component.getSelectedRowKeys();
            if (keys.length == 0 && isObjectNullOrEmpty(lastSelectedRow)) {
                e.component.selectRowsByIndexes([0]);
            } else if (lastSelectedRow) {
                this.changeSelectedRow();
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (e.selectedRowsData && e.selectedRowsData.length > 0) {
                this.selectedPartNumber = e.selectedRowsData[0];
                this.selectedPartNumberIndex = this.partNumberDataObj.findIndex(partNumber => partNumber.gcustomerPartsPk == this.selectedPartNumber.gcustomerPartsPk);
            }
            this.changeSelectedRow();
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.dispCustPartInfo(e.data);
                } else {
                    this.selectedPartNumber = e.data;
                    this.selectedPartNumberIndex = this.partNumberDataObj.findIndex(partNumber => partNumber.gcustomerPartsPk == e.data.gcustomerPartsPk);
                    this.changeSelectedRow();
                }
            }
        };
        return gridConfig;
    }

    //navigation
    private updatePartNumberState() {
        let dataGrid = this.dataGrid.getGridInstance();
        setTimeout(() => {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            if (selectedKeys.length > 0) {
                this.selectedPartNumber = this.partNumberDataObj.find(item => item.gcustomerPartsPk == selectedKeys[0]);
                this.selectedPartNumberIndex = this.partNumberDataObj.findIndex(partNumber => partNumber.gcustomerPartsPk == selectedKeys[0]);
            }
        }, 10);
    }

    prevPartRecord() {
        if (!this.dataGrid) return;
        let dataGrid = this.dataGrid.getGridInstance();
        let selectedKeys = dataGrid.getSelectedRowKeys();
        if (selectedKeys.length === 0) return;

        let currentIndex = dataGrid.getRowIndexByKey(selectedKeys[0]);
        if (currentIndex > 0) {
            dataGrid.selectRowsByIndexes([currentIndex - 1]);
            this.updatePartNumberState();
        }
    }

    nextPartRecord() {
        if (!this.dataGrid) return;
        let dataGrid = this.dataGrid.getGridInstance();
        let selectedKeys = dataGrid.getSelectedRowKeys();
        if (selectedKeys.length === 0) return;

        let currentIndex = dataGrid.getRowIndexByKey(selectedKeys[0]);
        let totalRows = dataGrid.getVisibleRows().length;
        if (currentIndex >= 0 && currentIndex < totalRows - 1) {
            dataGrid.selectRowsByIndexes([currentIndex + 1]);
            this.updatePartNumberState();
        }
    }

    firstPartRecord() {
        if (!this.dataGrid) return;
        let dataGrid = this.dataGrid.getGridInstance();
        if (dataGrid.getVisibleRows().length > 0) {
            dataGrid.selectRowsByIndexes([0]);
            this.updatePartNumberState();
        }
    }

    lastPartRecord() {
        if (!this.dataGrid) return;
        let dataGrid = this.dataGrid.getGridInstance();
        let visibleRows = dataGrid.getVisibleRows();
        if (visibleRows.length > 0) {
            dataGrid.selectRowsByIndexes([visibleRows.length - 1]);
            this.updatePartNumberState();
        }
    }

    allowPrevPart() {
        if (!this.dataGrid) return false;
        let dataGrid = this.dataGrid.getGridInstance();
        let selectedKeys = dataGrid.getSelectedRowKeys();
        if (selectedKeys.length === 0) return false;
        return dataGrid.getRowIndexByKey(selectedKeys[0]) > 0;
    }

    allowNextPart() {
        if (!this.dataGrid) return false;
        let dataGrid = this.dataGrid.getGridInstance();
        let selectedKeys = dataGrid.getSelectedRowKeys();
        if (selectedKeys.length === 0) return false;
        let currentIndex = dataGrid.getRowIndexByKey(selectedKeys[0]);
        return currentIndex >= 0 && currentIndex < dataGrid.getVisibleRows().length - 1;
    }

    setParamOnError() {
        this.dataEdited = true;
        this.relationNewRecord = true;
    }

    changeSelectedRow() {
        if (!this.selectedPartNumber || !this.dataGrid) return;
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRows([this.selectedPartNumber.gcustomerPartsPk], false);
    }

    findPart() {
        if (!this.currentScreenViewOnly) {
            this.partNumberFindForm.loadComponent().then(component => {
                component.showFindForm();
            });
        }
    }

    partNumberFindFormGridClickOK(rows) {
        $log.info("partNumberFindFormGridClickOK: ", rows);
        this.curPart = rows[0];
        this.setCurrentPartNumber();
    }

    setCurrentPartNumber() {
        this.dispData.partNumber = this.curPart.partNumber;
        this.dispData.partDesc = this.curPart.partDesc;
        this.dispData.pTraceBySerialNumber = this.curPart.traceBySerialNumber;
        this.dispData.pPromptCustSnInfo = this.curPart.promptCustSnInfo;
        this.dispData.pAutoGenSerialNumber = this.curPart.autoGenSerialNumber;
        this.dispData.pSerialNumberUniqueness = this.curPart.serialNumberUniqueness;
        this.dispData.pStartingSerialNumber = this.curPart.startingSerialNumber;
        this.dispData.pLastSerialNumberUsed = this.curPart.lastSerialNumberUsed;
        this.dispData.pEndingSerialNumber = this.curPart.endingSerialNumber;
        this.dispData.pPartFamily = this.curPart.partFamily;
        this.dispData.pPatternNumber = this.curPart.patternNumber;
        this.dispData.origBusinessUnit = this.curPart.businessUnit;
    }

    findPartFamily() {
        if (!this.currentScreenViewOnly) {
            this.partFamilyFindForm.loadComponent().then(component => {
                component.showFindForm();
            });
        }
    }

    partFamilyFindFormGridClickOK(rows) {
        this.curFamily = rows[0];
        this.dispData.partFamily = rows[0].partFamily;
        this.partFamChanged();
    }

    cleanup(eventType, transitionInfo?) {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.dataEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }
}
