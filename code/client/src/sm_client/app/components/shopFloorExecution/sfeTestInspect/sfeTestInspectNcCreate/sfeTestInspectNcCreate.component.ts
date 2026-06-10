'use strict';
import { OnInit, OnDestroy, AfterViewInit, Component, signal, viewChild, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import * as lodash from 'lodash';
import { Ncline } from 'src/sm_client/app/common/dataservice/domain/ncline.model';
import { Nonconform } from 'src/sm_client/app/common/dataservice/domain/nonconform.model';
import { NcCreateAndUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ncCreateAndUpdateRequestDTO.model';
import { NcCreateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ncCreateRequestDTO.model';
import { NcTypeExtDTO } from 'src/sm_client/app/common/dataservice/dto/ncTypeExtDTO.model';
import { NonconformanceGetRequestDTO } from 'src/sm_client/app/common/dataservice/dto/nonconformanceGetRequestDTO.model';
import { TraceableElementDTO } from 'src/sm_client/app/common/dataservice/dto/traceableElementDTO.model';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { dateToFrmtDateDetailed } from 'src/sm_client/app/utils/dateUtils';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { ShopFloorExecutionDomain } from '../../shopFloorExecution.domain';
import { ShopFloorExecutionService } from '../../shopFloorExecution.service';
import { ShopFloorExecutionCommonController } from '../../shopFloorExecutionCommon.controller';
import { SfeTestInspectNcCreateService } from './sfeTestInspectNcCreate.service';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';

@Component({
    selector: 'sfe-test-inspect-nc-create',
    templateUrl: './sfeTestInspectNcCreate.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class SfeTestInspectNcCreateComponent extends ShopFloorExecutionCommonController implements OnInit, OnDestroy, AfterViewInit {
	siRecordData: any;
	serialNums: any;
	sourceNcGridContainer: string;
	ncTypeListGridContainer: string;
	hasSelected = signal<boolean>(false);
	sourceNcgridCanEdit: boolean;
	isSerialized: any;
	sourceNCGenericName: string;
	gridConfiguration = signal<TipGridConfig<any> | null>(null);
	ncTypeListGridConfig = signal<TipGridConfig<NcTypeExtDTO> | null>(null);
	isNcCreating: boolean;
	ncRecord: Nonconform;
	ncLineItem: Ncline;
	ncRecordParams: NcCreateAndUpdateRequestDTO;
	ncType: any;
	serialMaster: any[];
	defectList = signal<any[]>([]);
	entryStateParams: any;
	ncTypeListGridData = signal<NcTypeExtDTO[]>([]);
	validData: boolean;
	warningYesNoMessage: any;
    // MIGRATION: StateParams replaced with any type for Angular Router compatibility
    stateParams: any;
	ncdefects: { ncsn: any; defectCode: any; modLinkFrom: string; modLinkSn: number; };
    defects: any[];
    ncTypeListDataGrid = viewChild<GridComponent>('ncTypeListGrid');
    sourceNcListDataGrid = viewChild<GridComponent>('sourceNcListGrid');

	constructor(shopFloorExecutiondomain: ShopFloorExecutionDomain, shopFloorExecutionService: ShopFloorExecutionService, tipSharedService: TipSharedService, private sfeTestInspectNcCreateService: SfeTestInspectNcCreateService, router: Router) {

	super("sfeTestInspectNcCreate", shopFloorExecutiondomain, tipSharedService, shopFloorExecutionService, tipSharedService.navigationService, router);
        this.domain = shopFloorExecutiondomain;
    }
	ngOnInit(): void {
		super.onInit();

        const currentParams = this.navigationService.getCurrentParams();

        // Retrieve params from sessionStorage (fallback to router state)
        const storedParams = sessionStorage.getItem('ncCreateParams');

        if (storedParams) {
            try {
                this.entryStateParams = JSON.parse(storedParams);
                // Clear it after reading to avoid stale data
                sessionStorage.removeItem('ncCreateParams');
            } catch (e) {
                this.entryStateParams = currentParams.data || currentParams || window.history.state?.data || window.history.state;
            }
        } else {
            // Fallback to router state if sessionStorage is empty
            this.entryStateParams = currentParams.data || currentParams || window.history.state?.data || window.history.state;
        }

        this.stateParams = currentParams;
		this.siRecordData = this.entryStateParams?.nonconformanceListDto;
        this.userData = this.angularDataService.getUser().getUserData();

        this.serialNums = (this.entryStateParams?.nonconformanceListDto?.defects?.length>0 && this.entryStateParams?.nonconformanceListDto?.defects[0]?.serials) ? this.entryStateParams?.nonconformanceListDto?.defects[0].serials : {};

        this.defects = this.siRecordData?.defects;

        if(this.siRecordData){
            this.createDefectList(this.defects);
        }
        this.sourceNcGridContainer = 'sourceNcGridContainer';
        this.ncTypeListGridContainer = 'ncTypeListGridContainer';
        this.activate();
        this.hasSelected.set(false);
        this.sourceNcgridCanEdit = false;
        this.sourceNCGenericName = GRID_CONTAINERS_GENERIC_NAMES.SOURCE_NC_GENERIC_NAME;
        this.isSerialized = this.siRecordData?.isSerialized; //view is not shown if isSerialized is false.

        if(this.stateParams.ncNumber != null && this.stateParams.ncsn != null) {
            this.getNcRecord(this.stateParams.ncNumber, this.stateParams.ncsn);
        }

	}
	ngOnDestroy(): void {
		super.onDestroy();;
	}
	
	ngAfterViewInit(): void {
		this.gridConfiguration.set(this.getGridConfiguration());
	}

    activate(): void {
        super.activate();
        this.isNcCreating = true;
        this.ncRecord = {};
        this.ncLineItem = {};
        this.ncRecordParams = {};
        this.ncType = this.domain.getNcType();
        this.serialMaster = [];
    }

    createDefectList(defectList: any): void {
        const newDefectList: any[] = [];

        if (!defectList || defectList.length === 0) {
            return;
        }

        for (let defectData of defectList) {
            // Use serials from defectData if available, fallback to this.serialNums
            let serials = defectData.serials || this.serialNums;

            let param = {
                "critCode":        defectData.critCode,
                "critSN":          defectData.critSN,
                "critType":        defectData.critType,
                "defectCode":      defectData.defectCode,
                "defectQty":       defectData.failQty,
                "instructions":    defectData.instructions,
                "defectLocation":  defectData.defectLocation,
                "remarks":         defectData.remarks,
                "measurementText": defectData.measurementText,
                "loginId":         defectData.loginId,
                "modLinkFrom":     defectData.modLinkFrom,
                "modLinkSn":       defectData.modLinkSn,
                "serials":         serials,
                "componentPart":   defectData.componentPart,
                "componentSerial": defectData.componentSerial,
                "refDesignator":   defectData.refDesignator,
                "supplier":        defectData.supplier,
                "siteCode":        defectData.siteCode,
                "serial":          null,
                "lineQty":         (serials && serials.length > 0) ? 1 : this.siRecordData.ncQtyNc
            };

            if (serials && serials.length > 0) {
                for (let i = 0; i < serials.length; i++) {
                    let tempParam = lodash.cloneDeep(param);
                    tempParam.serial = serials[i];
                    newDefectList.push(tempParam);
                }
            } else {
                newDefectList.push(param);
            }
        }
        this.defectList.set(newDefectList);
    }

    getGridConfiguration(): TipGridConfig<any> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.sourceNcGridContainer);   //Load default config from Grid Component
        gridConfig['columns'] = this.sfeTestInspectNcCreateService.getListGridColumns(this.lang());
        gridConfig['editing'] = {
            "mode": 'row',
            "allowUpdating": this.sourceNcgridCanEdit,
        };
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['onSelectionChanged'] = (e) => {
            this.hasSelected.set(e.selectedRowsData.length > 0);
        };
        gridConfig['onRowClick'] = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                e.component.selectAll();
            }
        };

        gridConfig['onInitialized'] = (e) => {
            e.component.selectAll();
        };

        gridConfig['paging'] = { "pageSize": 10 };
        return gridConfig;
    }

    onclickCreateNC(): void {
        const grid = this.sourceNcListDataGrid();
        if (grid) {
            let selectedKeys = grid.getGridInstance().getSelectedRowKeys();
            if (selectedKeys.length > 0) {
                this.generateNC();
            }
        }
    }

    generateNC(): void {
        this.createNc();
    }

    onclickCancel(): void {
        let fromState = lodash.get(this.tipSharedService, 'stateInfoService.stateInfo.previousState');
        this.navigate([fromState], { "data": this.entryStateParams?.nonconformanceListDto });
    }

    createNc(): void {
        //Clear domain data
        this.ncTypeListGridConfig.set(this.getNcTypeListGridConfigs());
        this.sfeTestInspectNcCreateService.getNcTypeList()
            .subscribe(data => {
                if (data.message) {
                    this.navigate(['error'], { "data": data.message });
                } else {
                    this.ncTypeListGridData.set(data.ncTypeList.filter( (obj) => {
                        if (this.tipSharedService.stateInfoService.getPreviousState().includes('/app/testinspect')) {
                            if (obj.appliesToSn == 'T') {
                                return obj;
                            }
                        } else if (obj.appliesToSfeSn == 'T') {
                            return obj;
                        }
                    }));
					showModal('#NcTypeSelect');
                }
            });
    }

    getNcTypeListGridConfigs(): TipGridConfig<NcTypeExtDTO> {
		let gridConfig = GridComponent.getGridDefaultConfig(this.ncTypeListGridContainer);   //Load default config from Grid Component
        gridConfig['columns'] = this.sfeTestInspectNcCreateService.getNcTypeListGridColumns(this.lang());
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['editing'] = {
            "mode": 'row'
        };
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            superOnContentReady(e);
            const grid = this.ncTypeListDataGrid();
            if (grid) {
                let dataGrid = grid.getGridInstance();
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0) {
                    e.component.selectRowsByIndexes([0]);
                }
            }
        };
        gridConfig['onRowClick'] = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && gridDoubleClick(e)) {
                this.ncTypeSelectOkClick();
            }
        };
        gridConfig['onKeyDown'] = (e) => {
            switch (e.event.key) {
                case "Enter":
                    e.handled = true;
                    this.ncTypeSelectOkClick();
                    break;
                case "Escape":
                    e.handled = true;
					showModal("#NcTypeSelect");
                    break;
            }
        };
        return gridConfig;
    }

    ncTypeSelectOkClick(): void {
        const grid = this.ncTypeListDataGrid();
        if (grid) {
            let dataGrid = grid.getGridInstance();
            let selectedRows = dataGrid.getSelectedRowsData();

            if (selectedRows.length > 0) {
                let ncType = selectedRows[0];
                this.domain.clearNcData();
                this.domain.setNcType(ncType);
                hideModal("#NcTypeSelect");
                this.saveNcDataToDb();
            }
        }
    }

    saveNcDataToDb(accepted?: any) {
        const defectList = this.defectList();
        this.ncRecord.ncPn = this.entryStateParams.nonconformanceListDto.partNumber;
        this.ncRecord.workOrder = this.entryStateParams.nonconformanceListDto.workOrder;
        this.ncRecord.ncLn = this.entryStateParams.nonconformanceListDto.lineNumber;
        this.ncRecord.ncSupplier = defectList[0].supplier, // Here we use defectList[0] because we have supplier and site code only in single defects
        this.ncRecord.supplier = defectList[0].supplier;
        this.ncRecord.ncReleaseNum = this.entryStateParams.nonconformanceListDto.releaseNumber;
        this.ncRecord.businessUnit = this.userData.businessUnit;
        this.ncRecord.ncType = this.domain.getNcType().typeCode;
        this.ncRecord.ncTypeRev = this.domain.getNcType().typeRev;
        this.ncRecord.ncInspector = this.userData.loginId;
        this.ncRecord.ncDateCreat = this.getCurrentDate();
        this.ncRecord.ncQtyNc = this.entryStateParams.nonconformanceListDto.ncQtyNc;
        this.ncRecord.ncLotQty = this.entryStateParams.nonconformanceListDto.lotQty;
        this.ncRecord.ncQtyInsp = this.entryStateParams.nonconformanceListDto.ncQtyInsp;
        this.ncRecord.siteCode = defectList[0].siteCode;
        this.ncRecord.customerNumber = this.userData.restrictCustomer;
        this.ncRecord.modLinkSn = this.entryStateParams.nonconformanceListDto.modLinkSn;
        //this.ncRecord.ncCommodity = this.entryStateParams.siRecordData.commRefNum;
        this.ncRecord.modLinkFrom = this.entryStateParams.nonconformanceListDto.modLinkFrom;
        this.ncRecord.stepOrderSub = this.entryStateParams.nonconformanceListDto.subStepOrder;
        this.ncRecord.stepOrder = this.entryStateParams.nonconformanceListDto.stepOrder;
        this.ncRecord.operationCode = this.entryStateParams.nonconformanceListDto.operationCode;
        this.ncRecord.ncProject = this.entryStateParams.nonconformanceListDto.project;
        if (this.ncRecord.ncDateCreat) {
            this.ncRecord.ncDateCreat = dateToFrmtDateDetailed(this.ncRecord.ncDateCreat);
        } else {
            this.ncRecord.ncDateCreat = $('#ncDateCreat').val() ? $('#ncDateCreat').val().toString() : null;
        }
        this.ncRecordParams.ncLineList = [];
        //this.ncLineCritQtyCalc();
        for (let i = 0; i < this.defects.length; i++) {
            this.createNcLine(i);
        }
        this.ncRecordParams.nonconformance = lodash.cloneDeep(this.ncRecord);
        this.ncRecordParams.loginId = this.userData.loginId;
        this.ncRecordParams.businessUnit = this.userData.businessUnit;
        this.ncRecordParams.isNcCreating = true;
        this.ncRecordParams.createFromSFE = true;

        this.ncRecordParams.serialMaster = [];
        this.serialMasterList();
        if (this.isNcCreating) {
            if (this.isSerialized) {
                this.ncRecordParams.isSerialized = this.isSerialized;
            } else if (this.ncRecordParams && this.ncRecordParams.serialMaster && this.ncRecordParams.serialMaster.length && this.ncRecordParams.serialMaster[0].serialNumber) {
                this.ncRecordParams.isSerialized = true;
            } else {
                this.ncRecordParams.isSerialized = false;
            }
            this.ncRecordParams.isLotControlled = false;
        }
        this.ncRecordParams.serialCreate = [];
        this.ncRecordParams.defects = [];
        for (let i = 0; i < defectList.length; i++) {
            this.serialCreateList(i);
            this.createNcDefects(i);
        }
        this.ncRecordParams.userAcceptedAllWarnings = accepted;

        if (this.entryStateParams.fromState === "/app/testinspect/testinspectcreate") {
            this.ncRecordParams.nonconformance.ncStatus = "NEW";
            setTimeout(() => {
                this.navigate(['/app/nonconformance/ncidentification'], {
                    "ncType":               this.domain.getNcType(),
                    "stateToReturn":        "/app/testinspect/testinspectcreate",
                    "fromModule":           "SN",
                    "ncDataInfo":           { "ncRecordParams": this.ncRecordParams, "screenName": "TEST_INSPECTION" },
                    "isCreateFromOtherMod": true });
            }, 0);
            return;
        } else if(this.entryStateParams.fromState === "/app/shopfloorexecution/sfetestinspect/sfetestinspectnccreate") {
            this.ncRecordParams.nonconformance.ncStatus = "NEW";
            this.domain.preventOpStepSelectionChangeDueToLinkedNCInProgress = true;
            setTimeout(() => {
                this.navigate(['/app/shopfloorexecution/sfenonconformance/sfencidentification'], {
                    "ncType":               this.domain.getNcType(),
                    "stateToReturn":        "/app/shopfloorexecution/sfetestinspect/sfetestinspectcreate",
                    "fromModule":           "SN",
                    "ncDataInfo":           { "ncRecordParams": this.ncRecordParams},
                    "isCreateFromOtherMod": true });
            }, 0);
            return;
        }
        this.sfeTestInspectNcCreateService.createNcFromSi(this.ncRecordParams)
            .subscribe(data => {
                if (data.message) {
                    this.handleValidationErrors(data.message);
                } else {
                    this.getNcRecord(data.nonconformance.ncnumber, data.nonconformance.ncsn).then(()=> {
                        this.domain.preventOpStepSelectionChangeDueToLinkedNCInProgress = true; // User should not be able to change the Op Step selection until the 'Done' button is clicked from NC screen.
                        this.domain.dispatchEvent("UPDATE_OP_STATUS"); 
                        this.navigate(['/app/shopfloorexecution/sfenonconformance/sfencdiscrepancy'], {});
                    })
                }
            });
    }

    getNcRecord(ncnumber: string, ncsn: number) {
        let reqParams: NonconformanceGetRequestDTO = {
            "ncnumber":       ncnumber,
            "loginId":        this.userData.loginId,
            "businessUnit":   this.userData.businessUnit,
            "ncsn":           ncsn,
            "siteCode":       this.ncRecord.siteCode,
            "supplierNumber": this.ncRecord.ncSupplier,
            "securityGroups": this.userData.securityGroups
        };
        return firstValueFrom(this.sfeTestInspectNcCreateService.getNcRecord(reqParams))
            .then(ncData => {
                if (ncData.message) {
                    this.showWarningMessageOk(ncData.message);
                    return Promise.reject();
                } else {
                    this.angularDataService.setNcData(ncData);
                    this.ncRecord = ncData.ncRecord;
                    return Promise.resolve();
                }
            });
    }

    handleValidationErrors( message: string ): void {
        let errors;
        let isJson: boolean = true;
        try {
            errors = JSON.parse( message );
        } catch ( e ) {
            isJson = false;
        }
        if ( message.indexOf( "exception" ) >= 0 || !isJson ) {
            this.messageDialogBoxService.show(message, MESSAGE_DIALOG_BOX.OK);
        } else {
            this.warningMessage.set('') ;
            this.domain.focusId = "";
            this.validData = true;
            this.domain.savedDataWarningMsgs = [];
            this.domain.userAcceptedWarnings = [];

            let str: string = "";
            let errorMsg: string = "";

            Object.keys( errors ).forEach( key => {
                let valType: string = errors[key][0];
                if ( valType == 'V' || valType == 'N' ) {
                     this.validData = false;
                    str =  this.lang().ENTER_VALID_VARIABLE;
                    errorMsg += ( str.replace( "%1%", key ) + '\n' );
                } else {
                    str =  this.lang().YES_NO_VARIABLE;
                    str = str.replace("%1%", key);
                    let pair = [ key, str ];
                     this.domain.savedDataWarningMsgs.push( pair );
                }
            } );

            if ( !this.validData ) {
                // If there are Errors, user cannot continue.
                this.domain.savedDataWarningMsgs = [];
                this.messageDialogBoxService.show(errorMsg, MESSAGE_DIALOG_BOX.OK);
            } else {
                // If there are Warnings, user must accept them to continue
                if ( this.domain.savedDataWarningMsgs.length ) {
                    this.showNextWarningMessage();
                }
            }
        }
    }

    showNextWarningMessage(): boolean {
        if ( this.domain.savedDataWarningMsgs.length ) {
            let key = this.domain.savedDataWarningMsgs[0][0];
            let str: string = this.domain.savedDataWarningMsgs[0][1];

            let warningMessage: string = str;
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == MESSAGE_DIALOG_BOX.YES) {
                    let index = this.domain.savedDataWarningMsgs.findIndex( function ( element ) {
                        return element[0] == key;
                    } );

                    if ( index > -1 ) {
                        this.domain.savedDataWarningMsgs.splice( index, 1 );
                        this.domain.userAcceptedWarnings.push( key );
                    }
                    this.showNextWarningMessage();
                }
            });
            return false;
        } else {
            this.saveNcDataToDb(true);
            return true;
        }
    }

    softWarningMessageClickYes(): void {
        switch ( this.warningYesNoMessage ) {
            case this.lang().NO_CRITERIA_LIMITATIONS_HAVE_BEEN_PROVIDED_WILL_APPLY_TO_ALL_INSPECTION:
                // this.saveDataToDb(); //! TODO Migration No function definition Need to test
                break;
            case this.lang().DELETE_RECORD_CONFIRM:
                // this.deleteDataFromDb(); //! TODO Migration No function definition Need to test
                break;
            default:
            {
                let self = this;
                let index = this.domain.savedDataWarningMsgs.findIndex( function ( element ) {
                    return element[0] ==  this.domain.focusId;
                } );

                if ( index > -1 ) {
                    this.domain.savedDataWarningMsgs.splice( index, 1 );
                    this.domain.userAcceptedWarnings.push( this.domain.focusId );
                }
                this.showNextWarningMessage();
                break;
            }
        }
    }

    softWarningMessageClickNo(): void {
        switch ( this.warningMessage() ) {
            case this.lang().NO_CRITERIA_LIMITATIONS_HAVE_BEEN_PROVIDED_WILL_APPLY_TO_ALL_INSPECTION:
                break;
            default:
                this.doFocus('#' + this.domain.focusId);
                break;
        }
    }

    // getCurrentDate() { // ! in common
    //     let currentDate = new Date();
    //     return currentDate;
    // }

    createNcLine(index: number): void {

        let currentNumber: number = index;
        this.ncLineItem = {
                "ncsn":                       this.ncRecord.ncsn,
                "ncLetter":                   this.getLetterFromNumber(currentNumber),
                "lineQty":                    this.defects[index].lineQty,
                "causeCode":                  '',
                "disposition":                '',
                "defectCode":                 this.defects[index].defectCode,
                "ncDesc":                     this.defects[index].remarks,
                "loginid":                    null,
                "ndate":                      null,
                "canumber":                   '',
                "ncLetterOrd":                0,
                "popupComplete":              'F',
                "defectQty":                  this.defects[index].failQty,
                "businessUnit":               this.userData.businessUnit,
                "defectLocation":             '',
                "revision":                   1,
                "isTextRevised":              'F',
                "dispPn":                     '',
                "dispPnSn":                   '',
                "childDocNcsn":               0,
                "processCode":                '',
                "isPopupRevised":             'F',
                "isAttachmentRevised":        'F',
                "detailTaskPlanReq":          this.ncType.activateDis == 'F' ? this.ncType.activateTaskPlanningDis : 'F',
                "isLetterDeleted":            'F',
                "referenceDesignator":        this.defects[index].refDesignator,
                "investigationMtsn":          0,
                "attachmentGrpInvestigation": 0,
                "isInvestTextRevised":        'F',
                "isInvestAttachmentRevised":  'F',
                "modLinkFrom":                'SN',
                "modLinkSn":                  0
            };
        this.ncRecordParams.ncLineList.push(this.ncLineItem);
    }

    getLetterFromNumber(currentNumber: number): string {
        if (currentNumber < 0) {
            return '';
        }
        let firstLetter: string = '';
        let secondLetter: string = '';
        if (currentNumber / 26 < 1) {
            firstLetter = '';
        } else {
            firstLetter = String.fromCharCode((currentNumber / 26) + 64);
        }
        secondLetter = String.fromCharCode((currentNumber % 26) + 65);
        return firstLetter + secondLetter;
    }

    serialMasterList(): void {
        if(!objectIsEmpty(this.serialNums)) {
            for (let serial of this.serialNums) {
                let param: TraceableElementDTO = {
                    "businessUnit": this.userData.businessUnit,
                    "serialNumber": serial,
                    "quantity":     1,
                    "modLinkFrom":  'SN',
                    "receiverNum":  '0'
                };
                this.ncRecordParams.serialMaster.push(param);   
            }
        }       
    }

    serialCreateList(index: number): void {
        if (index < this.ncRecordParams.ncLineList.length) {
            const defectList = this.defectList();
            let serial = defectList[index].serial;
            let letter = this.ncRecordParams.ncLineList[index].ncLetter;
            let param: NcCreateRequestDTO = {
                "ncsn":         this.ncRecord.ncsn,
                "businessUnit": this.userData.businessUnit,
                "serialNumber": serial,
                "ncLetter":     letter,
            };
            this.ncRecordParams.serialCreate.push(param);
        }
    }

    createNcDefects(index: number): void {
        const defectList = this.defectList();
        this.ncdefects =
            {
                "ncsn":        this.ncRecord.ncsn,
                "defectCode":  defectList[index].defectCode,
                "modLinkFrom": 'SN',
                "modLinkSn":   0
            };

        this.ncRecordParams.defects.push(this.ncdefects);
    }
}
