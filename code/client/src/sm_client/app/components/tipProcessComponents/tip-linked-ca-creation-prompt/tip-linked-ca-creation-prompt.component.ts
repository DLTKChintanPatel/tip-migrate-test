import { AfterViewInit, Component, ElementRef, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { FmeTypeCaRelationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/fmeTypeCaRelationRequestDTO.model';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { TipGridColumn, TipGridConfig } from '../../tipBasicComponents/grid/grid.types';
import { TipAttachmentSettings } from '../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import $log from 'hlog';
import { GridComponent, gridDoubleClick } from '../../tipBasicComponents/grid/grid.component';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { NcLineItem } from '../../nonconformance/nonconformanceCommon.controller';
import { Nonconform } from 'src/sm_client/app/common/dataservice/domain/nonconform.model';
import { MESSAGE_DIALOG_BOX } from '../../common/enums-angular';
import { NcTypeCaRelationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ncTypeCaRelationRequestDTO.model';
import { RskTypeCaRelationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rskTypeCaRelationRequestDTO.model';
import { CmTypeCaRelationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/cmTypeCaRelationRequestDTO.model';
import { BaseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/baseRequestDTO.model';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { CaTypesResponseDTO } from 'src/sm_client/app/common/dataservice/dto/caTypesResponseDTO.model';
import { CaRelationDTO } from 'src/sm_client/app/common/dataservice/dto/caRelationDTO.model';
import { CaType } from 'src/sm_client/app/common/dataservice/domain/caType.model';
import { BaseDTO } from 'src/sm_client/app/common/dataservice/dto/baseDTO.model';
import { RskCaRelationDTO } from 'src/sm_client/app/common/dataservice/dto/rskCaRelationDTO.model';
import { CustomElementGetRequestDTO } from 'src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model';
import { CustomElementDTO } from 'src/sm_client/app/common/dataservice/dto/customElementDTO.model';
import { NcCustomDataGetRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ncCustomDataGetRequestDTO.model';
import { NcCustomData } from 'src/sm_client/app/common/dataservice/domain/ncCustomData.model';
import { ChCustomDataGetRequestDTO } from 'src/sm_client/app/common/dataservice/dto/chCustomDataGetRequestDTO.model';
import { AttachmentCopyRequestDTO } from 'src/sm_client/app/common/dataservice/dto/attachmentCopyRequestDTO.model';
import { UIRouter } from '@uirouter/core';
import { StateInfoService } from 'src/sm_client/app/common/stateInfoService/stateInfoService.service';
import { CaData, ExtendedCaRecord } from '../../correctiveAction/correctiveAction.domain';
import lodash from 'lodash';
import { CaStdLinesRequestDTO } from 'src/sm_client/app/common/dataservice/dto/caStdLinesRequestDTO.model';
import { StandardTextListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/standardTextListRequestDTO.model';
import { CaStdLines } from 'src/sm_client/app/common/dataservice/domain/caStdLines.model';
import { GStandardText } from 'src/sm_client/app/common/dataservice/domain/gStandardText.model';
import { ExtendedChRecordType } from '../../complaintHandling/complaintHandlingCommon.controller';
import { ChEvaluationDTO } from 'src/sm_client/app/common/dataservice/dto/chEvaluationDTO.model';
import { CmRecord } from 'src/sm_client/app/common/dataservice/domain/cmRecord.model';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { LinkedCaCreationRskRecordType } from '../../riskManagement/rskTaskPlan/rskTaskPlan.component';
import { ExtendedFmeRecord } from '../../failureModeEffects/failureModeEffects.domain';

export type LinkedCaCreationParams = {
	parentLines?: LinkedCaCreationLineLetterType[];
	parentModule?: string;
	letterFieldName?: string;
	parentRecord?: LinkedCaCreationParentRecordType;
	propertyMap?: Map<string, string>;
	allowLetterSelect?: boolean;
	defaultLine?: LinkedCaCreationLineLetterType;
	caDataField?: string;
	moduleFk?: number;
	moduleRev?: number;
	moduleName?: string;
	moduleSn?: number;
	screenName?: string;
	skipLetterSelection?: boolean;
	currentModule?: string;
	flowedOverCaValues?: ExtendedCaRecord;
}


// TODO Migration: add other line item types when they are migrated (RSK, FME, CA); Remove properties added here if already included in other
export type LinkedCaCreationLineLetterType = (NcLineItem | ChEvaluationDTO) & { 
	defaultAttachmentGrp?: number;
	loadDefaultDiscrepancyDesc?: boolean;
	discrepSourceMtsn?: number;
	discrepSourceBU?: string;
	discrepSourceModule?: string;
	discrepMtsn?: number;
	moduleType?: string
}  & {[key: string]: any};

export type LinkedCaCreationParentRecordType = (Nonconform | ExtendedChRecordType | CmRecord | LinkedCaCreationRskRecordType | ExtendedFmeRecord) & {[key: string]: any}; // TODO Migration: add other record types when they are migrated (FME, CA)

export interface caTypeRelations extends BaseDTO {
    caRelation?: (CaRelationDTO & RskCaRelationDTO)[];
    caTypeList?: CaType[];
}

export type LinkedCaRecordCreateParams = {
	loginId: string;
	isCaCreating: boolean;
	isCaUpdating: boolean;
	isCaDeleting: boolean;
	userAcceptedAllWarnings: boolean;
	businessUnit: string;
	correct: ExtendedCaRecord;
	followupText: string;
	effectivenessText: string;
	dateExtendedComments: string;
	modLinkNum: string;
	screenName: string;
	moduleSn: number;
	fromModule: string;
	customElementsData: NcCustomData[];
}

export type LinkedCaRecordCreateDataInfo = {
	caRecordParams: LinkedCaRecordCreateParams;
	parentLines: LinkedCaCreationLineLetterType[];
	selectedLetters: LinkedCaCreationLineLetterType[];
	letterFieldName: string;
	parentRecord: LinkedCaCreationParentRecordType;
};


@Component({
  selector: 'tip-linked-ca-creation-prompt',
  templateUrl: './tip-linked-ca-creation-prompt.component.html'
})
export class TipLinkedCaCreationPromptComponent implements OnInit, AfterViewInit {

	@Input() vari: any;	
	@Output() cancelCreationUnlock = new EventEmitter();

	@ViewChild('caTypeModal', { static: false }) caTypeModal: ElementRef;
	@ViewChild('letterSelectForCa', { static: false }) letterSelectForCa: ElementRef;
	
	@ViewChild('letterDataGrid') letterDataGrid: GridComponent;
    @ViewChild('caTypeListGrid') caTypeListGrid: GridComponent;
	
	caTypeGridContainerLinkedCa: string = "caTypeGridContainerLinkedCa";
	letterDataGridContainer: string = "letterDataGridContainer";
	userData: any;
	ncLikeModules: string[] = [
		"NC",
		"FME",
		"RSK",
		"CM",
	];
	caTypeDiscrepancyLoaded: boolean = false;
	discrepancyAttachSettings: TipAttachmentSettings;
	standardTextAttachSettings: TipAttachmentSettings;
	params: LinkedCaCreationParams;
	lettersForCreateCAListData: LinkedCaCreationLineLetterType[];
	letterDataGridConfig: TipGridConfig<LinkedCaCreationLineLetterType>;
	selectedLetters: LinkedCaCreationLineLetterType[];
	caTypeListGridData: CaType[];
	customElements: CustomElementDTO[];
	customDataDivArray: number[];
	customElementsData: NcCustomData[];
	attachmentGrp: number;
	discrepSourceMtsn: number;
	descriptionText: string;
	discrepSourceModule: string;
	caTypeListGridConfig: TipGridConfig<CaType>;
	parentModule: string | undefined;

	constructor(private angularDataService: AngularDataService, private tipSharedService: TipSharedService, private uiRouter: UIRouter, private stateInfoService: StateInfoService) { 
  	}

	ngOnInit(): void {
		this.userData = this.angularDataService.getUser().getUserData();
	}

	ngAfterViewInit(): void {
		for (let id of [this.caTypeModal, this.letterSelectForCa]) {
			($(id.nativeElement).find('.modal-content') as any).resizable({ "minWidth": 400, "handles": 'e' });
			($(id.nativeElement).find('.modal-content') as any).draggable({ "handle": '.modal-header' });
			$(id.nativeElement).on('show.bs.modal', function() {
				$(this).find('.modal-body').css({
					'max-height': '100%'
				});
			});
		}
		this.initAttachmentBars();
	}

	initAttachmentBars(): void {
		this.discrepancyAttachSettings = {
			"moduleType":    "CA",
			"businessUnit":  this.userData.businessUnit,
			"attachmentGrp": 0
		};
		this.standardTextAttachSettings = {
			"moduleType":    "G",
			"businessUnit":  "",
			"attachmentGrp": 0
		};
	}

	createCa(): void {
		if (this.params.allowLetterSelect) {
			this.lettersForCreateCAListData = [];
			if (this.params.parentLines && this.params.parentLines.length > 0) {
				this.letterDataGridConfig = this.getLetterDataGridConfig();
				for (let i = 0; i < this.params.parentLines.length; i++) {
					if (!this.params.parentLines[i][this.params.caDataField]) {    //TODO
						this.lettersForCreateCAListData.push(this.params.parentLines[i]);
					}
				}
			}
			if (this.lettersForCreateCAListData.length > 0) {
				//view Multi select letter modal
				if (!this.params.skipLetterSelection) {
					showModal(this.letterSelectForCa.nativeElement);
					setTimeout(() => {
						this.letterDataGrid.getGridInstance().refresh();
					}, 100);
				} else {
					this.selectedLetters = this.lettersForCreateCAListData.slice();
					this.initCA();
				}
			}
		} else {
			let selectedLetter = [];
			selectedLetter.push(this.params.defaultLine);
			this.selectedLetters = selectedLetter;
			this.initCA();
		}
	}

	getLetterDataGridConfig(): TipGridConfig<LinkedCaCreationLineLetterType> {
		let gridConfig = GridComponent.getGridDefaultConfig(this.letterDataGridContainer);
		gridConfig.columns = this.getLetterDataGridColumns(this.vari[0], this.params.letterFieldName);
		gridConfig.selection = {
			"mode": "multiple"
		};
		return gridConfig;
	}

	insertLetterForCA(): void {
		let rows = this.getSelectedRow();
		if (rows && rows.length > 0) {
			hideModal(this.letterSelectForCa.nativeElement);
			this.selectedLetters = rows;
			this.initCA();
		} else {
			this.tipSharedService.messageDialogBoxService.show(this.vari[0].AT_LEAST_ONE_ROW, MESSAGE_DIALOG_BOX.OK);
		}
	}

	getSelectedRow(): LinkedCaCreationLineLetterType[] {
		let rows = this.letterDataGrid.getGridInstance().getSelectedRowsData();
		return rows;
	}

	isNcLikeModule(module: string): boolean {
		return this.ncLikeModules.includes(module);
	}

	initCA(): void {
		let prom: Promise<void>;
		if (this.isNcLikeModule(this.parentModule)) {
			let promise1: Promise<caTypeRelations>;
			if (this.parentModule == 'NC') {
				promise1 = this.initNc();
			} else if (this.parentModule == 'FME') {
				promise1 = this.initFme();
			} else if (this.parentModule == 'RSK') {
				promise1 = this.initRsk();
			} else if (this.parentModule == 'CM') {
				promise1 = this.initCm();
			}

			prom = promise1.then(data => {
				if (data.message) {
					this.tipSharedService.messageDialogBoxService.show(this.vari[0][data.message] ? this.vari[0][data.message] : data.message, MESSAGE_DIALOG_BOX.OK);
				} else {
					let intersect: CaType[] = [];
					if (data.caRelation && data.caRelation.length > 0 && data.caTypeList && data.caTypeList.length > 0) {
						if (this.parentModule == 'RSK') {
							data.caRelation = data.caRelation.filter(relation => relation.riskImpact == this.params.parentRecord.maxRiskImpact);
						}
						for (let i = 0 ; i < data.caRelation.length ; i++) {
							let res = data.caTypeList.find(item => item.type == data.caRelation[i].type);
							if (res) {
								intersect.push(res);
							}
						}
					} else {
						intersect = data.caTypeList;
					}
					this.caTypeListGridData = intersect;
				}
			});
		} else {
			prom = this.nonNC().then(data => {
				if (data.message) {
					this.tipSharedService.messageDialogBoxService.show(this.vari[0][data.message] ? this.vari[0][data.message] : data.message, MESSAGE_DIALOG_BOX.OK);
				} else {
					this.caTypeListGridData = data.caTypes;
				}
			});
		}
		prom.then(() => {
			if (this.caTypeListGridData.length > 1) {
				showModal(this.caTypeModal.nativeElement);
			} else if (this.caTypeListGridData.length == 1) {
				this.createCaWithCaType(this.caTypeListGridData[0]);
			} else {
				this.tipSharedService.messageDialogBoxService.show(this.vari[0].NO_TYPES_AVAILABLE, MESSAGE_DIALOG_BOX.OK);
			}
		});
	}

	initNc(): Promise<caTypeRelations> {
		let params: NcTypeCaRelationRequestDTO = {
			"businessUnit": this.userData.businessUnit,
			"ncType":       this.params.parentRecord.ncType
		};
		return firstValueFrom(this.tipSharedService.angularDataService.getNcTypeCaRelation(params).pipe(map(response => response.body)));
	}

	initFme(): Promise<caTypeRelations> {
		let params: FmeTypeCaRelationRequestDTO = {
			"businessUnit": this.userData.businessUnit,
			"fmeType":      this.params.parentRecord.fmeType,
			"fmeTypeRev":   this.params.moduleRev
		};
		return firstValueFrom(this.tipSharedService.angularDataService.getFmeTypeCaRelation(params).pipe(map(response => response.body)));
	}

	initRsk(): Promise<caTypeRelations> {
		let params: RskTypeCaRelationRequestDTO = {
			"businessUnit": this.userData.businessUnit,
			"rskType":      this.params.parentRecord.rskType,
			"rskTypeRev":   this.params.moduleRev
		};
		return firstValueFrom(this.tipSharedService.angularDataService.getRskTypeCaRelation(params).pipe(map(response => response.body)));
	}

	initCm(): Promise<caTypeRelations> {
		let params: CmTypeCaRelationRequestDTO = {
			"businessUnit": this.userData.businessUnit,
			"cmType":       this.params.parentRecord.cmType,
			"typeRev":      this.params.moduleRev
		};
		return firstValueFrom(this.tipSharedService.angularDataService.getCmTypeCaRelation(params).pipe(map(response => response.body)));
	}

	nonNC(): Promise<CaTypesResponseDTO> {
		let params: BaseRequestDTO = {
			"businessUnit": this.userData.businessUnit,
		};
		return firstValueFrom(this.tipSharedService.angularDataService.getCaTypesListForSpc(params).pipe(map(response => response.body)));
	}

	selectedCaType() {
		let rows = this.caTypeListGrid.getGridInstance().getSelectedRowsData();
		if (rows.length > 0) {
			hideModal(this.caTypeModal.nativeElement);
			this.createCaWithCaType(rows[0]);
		}
	}

	/**Load custom element in screen */
	loadCustomElements(): Promise<void> {
		let params: CustomElementGetRequestDTO = {
			"moduleFk":     this.params.moduleFk,
			"moduleRev":    this.params.moduleRev,
			"moduleSn":     this.params.moduleSn,
			"businessUnit": this.params.parentRecord ? this.params.parentRecord.businessUnit : "",
			"moduleName":   this.params.moduleName,
			"screenName":   this.params.screenName
		};
		this.customElements = [];
		if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
			return firstValueFrom(this.tipSharedService.angularDataService.getAllCustomElements(params).pipe(map(response => response.body))).then(data => {
				let message = data.message;
				if (!message) {
					this.customDataDivArray = [];
					if (data.elements && data.elements.length > 0) {
						this.customElements = data.elements;
						for (let i = 0; i < data.elements.length; i++) {
							if (data.elements[i].canFlowOver == "T") {
								this.customDataDivArray.push(data.elements[i].elementId);
							}
						}
					}
				}
			});
		} else {
			return Promise.resolve();
		}
	}

	loadCustomElementsData(): Promise<void> {
		this.customElementsData = [];
		//No need to call if there are no custom elements in screen
		if (this.params.parentRecord && this.customDataDivArray && this.customDataDivArray.length > 0) {
			if (this.params.moduleName == "NC" && this.params.parentRecord.ncsn) {
				let params: NcCustomDataGetRequestDTO = {
					"elementId":    this.customDataDivArray,
					"ncsn":         this.params.parentRecord.ncsn,
					"screenName":   this.params.screenName,
					"businessUnit": this.params.parentRecord ? this.params.parentRecord.businessUnit : ""
				};
				return firstValueFrom(this.tipSharedService.angularDataService.getSavedCustomElementDataForNc(params).pipe(map(response => response.body))).then(data => {
					let message = data.message;
					if (message) {
						this.tipSharedService.messageDialogBoxService.show(message, MESSAGE_DIALOG_BOX.OK);
					} else {
						if (data.customElementsData) {
							this.customElementsData = data.customElementsData;
						}
					}
				});
			} else if (this.params.moduleName == "CH" && this.params.parentRecord.chsn) {
				let params: ChCustomDataGetRequestDTO = {
					"elementId":    this.customDataDivArray,
					"chsn":         this.params.parentRecord.chsn,
					"screenName":   this.params.screenName,
					"businessUnit": this.params.parentRecord ? this.params.parentRecord.businessUnit : ""
				};
				return firstValueFrom(this.tipSharedService.angularDataService.getSavedCustomElementDataForCh(params).pipe(map(response => response.body))).then(data => {
					let message = data.message;
					if (message) {
						this.tipSharedService.messageDialogBoxService.show(message, MESSAGE_DIALOG_BOX.OK);
					} else {
						if (data.customElementsData) {
							this.customElementsData = data.customElementsData;
						}
					}
				});
			} else {
				return Promise.resolve();
			}
		} else {
			return Promise.resolve();
		}
	}

	saveCustomElementsAttachment(): Promise<void> {
		if (this.customElementsData && this.customElementsData.length > 0) {
			let processPromiseList = [];
			for (let index = 0; index < this.customElementsData.length; index++) {
				this.attachmentGrp = 0;
				if (this.customElementsData[index].attachmentGrp > 0) {
					let promise = this.copyAttachmentGrpFrmCustomData(this.customElementsData[index], this.params.moduleName).then(()=>{
						this.customElementsData[index].attachmentGrp = this.attachmentGrp;
					});
					processPromiseList.push(promise);
				}
			}
			return Promise.all(processPromiseList).then(()=>{});
		} else {
			return Promise.resolve();
		}
	}

	copyAttachmentGrpFrmCustomData (element: NcCustomData, moduleType: string): Promise<void> {
		let customDataFromAttachSettings  = {
			"moduleType":    "G",
			"businessUnit":  "",
			"attachmentGrp": 0
		};
		let customDataToAttachSettings = {
			"moduleType":    "CA",
			"businessUnit":  this.userData.businessUnit,
			"attachmentGrp": 0
		};

		customDataFromAttachSettings.businessUnit = element.businessUnit;
		customDataFromAttachSettings.moduleType = moduleType || "CA";
		customDataFromAttachSettings.attachmentGrp = element.attachmentGrp || 0;

		let responsePromise = Promise.resolve();
		if (customDataFromAttachSettings.attachmentGrp != 0) {
			let copyAttachmentsDTO: AttachmentCopyRequestDTO = {
				"copyFromAttachmentDTO": {},
				"copyToAttachmentDTO":   {}
			};

			copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = customDataFromAttachSettings.moduleType;
			copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
			copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = customDataFromAttachSettings.businessUnit;
			copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = customDataFromAttachSettings.attachmentGrp;

			copyAttachmentsDTO.copyToAttachmentDTO.moduleType = customDataToAttachSettings.moduleType;
			copyAttachmentsDTO.copyToAttachmentDTO.rStatus = "A";
			copyAttachmentsDTO.copyToAttachmentDTO.businessUnit = customDataToAttachSettings.businessUnit;
			copyAttachmentsDTO.copyToAttachmentDTO.attachmentGrp = customDataToAttachSettings.attachmentGrp;

			return firstValueFrom(this.tipSharedService.angularDataService.copyAttachments(copyAttachmentsDTO))
				.then(result => {
					this.attachmentGrp = result;
				});
		} else {
			return Promise.resolve();
		}
	}

	createCaWithCaType(caType: CaType): void {
		this.loadCustomElements().then(() => {
			this.loadCustomElementsData().then(() => {
				this.saveCustomElementsAttachment().then(() => {
				//Return if no parentRecordSelected
					let modLinkNum;
					switch (this.parentModule) {
						case 'NC':
							modLinkNum = this.params.parentRecord.ncnumber;
							break;
						case 'FME':
							modLinkNum = this.params.parentRecord.fmenumber;
							break;
						case 'RSK':
							modLinkNum = this.params.parentRecord.rsknumber;
							break;
						case 'CH':
							modLinkNum = this.params.parentRecord.chnumber;
							break;
						case 'CM':
							modLinkNum = this.params.parentRecord.cmnumber;
							break;
						default:
							modLinkNum = "";
					}
					let params: LinkedCaRecordCreateParams = {
						"loginId":                 this.userData.loginId,
						"isCaCreating":            true,
						"isCaUpdating":            false,
						"isCaDeleting":            false,
						"userAcceptedAllWarnings": true,
						"businessUnit":            this.userData.businessUnit,
						"correct":                 this.createCaRecordForLinkedCa(caType, this.areValuesFlowingOverFromParent()),
						"followupText":         '',
						"effectivenessText":    '',
						"dateExtendedComments": '',
						"modLinkNum":           modLinkNum,
						"screenName":           this.params.screenName,
						"moduleSn":             this.params.moduleSn,
						"fromModule":           this.params.moduleName,
						"customElementsData":   this.customElementsData
					};

					this.attachmentGrp = 0;
					this.descriptionText = "";
					let processPromises = [];
					for (let index = 0; index < this.params.parentLines.length; index++) {
						let loadExistingDiscrepancyData = !this.shouldLoadDefaultDiscrepancyData(this.params.parentLines[index]);
						if (loadExistingDiscrepancyData) {
							this.attachmentGrp = 0;
							let promise = this.setAttachmentDataFromOtherModule(this.params.parentLines[index], this.parentModule).then(()=>{
								this.params.parentLines[index].defaultAttachmentGrp = this.attachmentGrp;
							});
							processPromises.push(promise);
						} else if (caType.caTypeExt.discrepancyDesc) {
							let promise = this.handleDefaultDiscrepanyData(caType).then(()=>{
								this.params.parentLines[index].loadDefaultDiscrepancyDesc = true;
								this.params.parentLines[index].discrepSourceMtsn = this.discrepSourceMtsn;
								this.params.parentLines[index].discrepSourceBU = this.userData.businessUnit;
								this.params.parentLines[index].discrepSourceModule = this.discrepSourceModule;
								this.params.parentLines[index].defaultAttachmentGrp = this.attachmentGrp;
							});
							processPromises.push(promise);
						}
					}
					Promise.all(processPromises).then(()=>{
						this.processCreateCaWithCaType (caType, params);
					});
				});
			});
		});
	}

	areValuesFlowingOverFromParent(): boolean {
		return this.parentModule === 'CM';
	}

	createCaRecordForLinkedCa(caType: CaType, hasFlowOverValue: boolean): ExtendedCaRecord {
		let record: ExtendedCaRecord;

		if(hasFlowOverValue) {
			record = lodash.cloneDeep(this.params.flowedOverCaValues);
		} else {
			record = this.getLinkedCaRecordFromParentMapping();
		}

		record.caType = caType.type;
		record.typeRev = caType.typeRev;
		record.caStatus = 'NEW';
		record.businessUnit = this.userData.businessUnit;
		record.caNcnumber = isNullOrEmpty(this.params.parentRecord.ncsn) ? undefined : this.params.parentRecord.ncsn.toString();
		record.modLinkFrom = this.parentModule;
		record.caWhoResp = this.userData.loginId;
		record.modLinkSn = record.modLinkSn ?? this.params.moduleSn;

		return record;
	}

	setAttachmentDataFromOtherModule(lineData: LinkedCaCreationLineLetterType, moduleType: string): Promise<void> {
		let currentLine = { ...lineData, "moduleType": moduleType };
		this.setStandardTextAttachSettings(currentLine);
		return this.copyAttachmentGrpFrmStandTextToDiscrepancy();
	}

	processCreateCaWithCaType(caType: CaType, params: LinkedCaRecordCreateParams) {
		let caDataInfo: LinkedCaRecordCreateDataInfo = {
			"caRecordParams":  params,
			"parentLines":     this.params.parentLines,
			"selectedLetters": this.selectedLetters,
			"letterFieldName": this.params.letterFieldName,
			"parentRecord":    this.params.parentRecord
		};
		this.uiRouter.stateService.go('app.correctiveaction.caidentification', { "caType": caType, "caReturnState": this.stateInfoService.getCurrentState(), "fromModule": this.parentModule, "caDataInfo": caDataInfo, "isCreateFromOtherMod": true, "flowOverItemMasterDataSegments": true  });
		
	}

	shouldLoadDefaultDiscrepancyData(lineData: LinkedCaCreationLineLetterType): boolean {
		return !((lineData.discrepMtsn && lineData.discrepMtsn > 0) || (lineData.discrepSourceMtsn && lineData.discrepSourceMtsn > 0) || this.checkNcLine(lineData) || this.checkDescriptionFromOtherModules(lineData));
	}

	checkNcLine(lineData: LinkedCaCreationLineLetterType): boolean {
		return lineData.nclineMtsn && lineData.nclineMtsn > 0;
	}

	checkDescriptionFromOtherModules(lineData: LinkedCaCreationLineLetterType): boolean {
		return lodash.get(lineData, "discrepSourceMtsn", 0) > 0;
	}

	handleDefaultDiscrepanyData(caType: CaType): Promise<void> {
		if (!this.caTypeDiscrepancyLoaded) {
			this.caTypeDiscrepancyLoaded = true;
			return this.getDefaultDiscrepancyDescData(caType)
				.then((discrepancyDescData)=>{
					this.discrepSourceMtsn = discrepancyDescData.standMessMtsn || discrepancyDescData.standardTextMtsn;
					this.setStandardTextAttachSettings(discrepancyDescData);
					return this.copyAttachmentGrpFrmStandTextToDiscrepancy();
				});
		} else {
			return Promise.resolve();
		}
	}

	getDefaultDiscrepancyDescData(caType: CaType): Promise<CaStdLines & GStandardText & {moduleType?: string}> {
		let discrepancyDesc = caType.caTypeExt.discrepancyDesc;
		let discrepancyDescTable = caType.caTypeExt.discrepancyDescTable;
		if (discrepancyDescTable == 'CaStdLines') {
			return this.getMessageNumFromCaStdLines (caType, discrepancyDesc);
		} else if (discrepancyDescTable == 'GStandardText') {
			return this.getMessageNumFromGStandardText (discrepancyDesc);
		}
	}

	getMessageNumFromCaStdLines(caType: CaType, discrepancyDesc: string): Promise<CaStdLines & {moduleType?: string}>  {
		let params: CaStdLinesRequestDTO = {
			"businessUnit":   this.userData.businessUnit,
			"caType":         caType.type,
			"useCaToStdText": caType.useCaToStdText,
			"messagenum":     discrepancyDesc
		};

		return firstValueFrom(this.tipSharedService.angularDataService.getStandardText(params).pipe(map(response => response.body)))
			.then(result => {
				if (result.message) {
					let warningMessage = result.message;
					this.tipSharedService.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
					return {};
				} else {
					this.discrepSourceModule = "CA";
					return { ...result.standardTexts[0], "moduleType": this.discrepSourceModule } || {};
				}
			});
	}

	getMessageNumFromGStandardText(discrepancyDesc: string): Promise<GStandardText & {moduleType?: string}> {
		let params: StandardTextListRequestDTO = {
			"standardText": {
				"appliesToCaDiscrepancy": 'T',
				"businessUnit":           this.userData.businessUnit,
				"RStatus":                'A',
				"shortDesc":              discrepancyDesc
			},
			"businessUnit": this.userData.businessUnit,
			"rStatus":      'A'
		};

		return firstValueFrom(this.tipSharedService.angularDataService.getStandardTextList(params).pipe(map(response => response.body)))
			.then(result => {
				if (result.message) {
					let warningMessage = result.message;
					this.tipSharedService.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
					return {};
				} else {
					this.discrepSourceModule = "G";
					return { ...result.standardTextList[0], "moduleType": this.discrepSourceModule } || {};
				}
			});
	}

	setStandardTextAttachSettings(selectedRowData: LinkedCaCreationLineLetterType): void {
		this.standardTextAttachSettings.businessUnit = selectedRowData.businessUnit;
		this.standardTextAttachSettings.moduleType = selectedRowData.moduleType || "CA";
		this.standardTextAttachSettings.attachmentGrp = selectedRowData.attachmentGrp || 0;
	}

	copyAttachmentGrpFrmStandTextToDiscrepancy(): Promise<void> {
		let responsePromise = Promise.resolve();
		if (this.standardTextAttachSettings.attachmentGrp != 0) {
			let copyAttachmentsDTO: AttachmentCopyRequestDTO = {
				"copyFromAttachmentDTO": {},
				"copyToAttachmentDTO":   {}
			};

			copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = this.standardTextAttachSettings.moduleType;
			copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
			copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = this.standardTextAttachSettings.businessUnit;
			copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = this.standardTextAttachSettings.attachmentGrp;

			copyAttachmentsDTO.copyToAttachmentDTO.moduleType = this.discrepancyAttachSettings.moduleType;
			copyAttachmentsDTO.copyToAttachmentDTO.rStatus = "A";
			copyAttachmentsDTO.copyToAttachmentDTO.businessUnit = this.discrepancyAttachSettings.businessUnit;
			copyAttachmentsDTO.copyToAttachmentDTO.attachmentGrp = this.discrepancyAttachSettings.attachmentGrp;

			return firstValueFrom(this.tipSharedService.angularDataService.copyAttachments(copyAttachmentsDTO))
				.then(result => {
					this.attachmentGrp = result;
				});
		}
		return responsePromise;
	}

	getCaTypeListGridConfigs(): TipGridConfig<CaType> {
		let gridConfig = GridComponent.getGridDefaultConfig(this.caTypeGridContainerLinkedCa);
		gridConfig.columns = this.getCaTypeListGridColumns(this.vari[0]);
		gridConfig.columnAutoWidth = true;
		gridConfig.wordWrapEnabled = true;
		gridConfig.editing = {
			"mode": 'row'
		};
		let superOnContentReady = gridConfig.onContentReady;
		gridConfig.onContentReady = (e) => {
			$log.info('onContentReady');
			superOnContentReady(e);
			var keys = e.component.getSelectedRowKeys();
			if (keys.length == 0) {
				e.component.selectRowsByIndexes([0]);
			}
		};
		gridConfig.onSelectionChanged = (e) => {
			$log.info('onSelectionChanged', e);
		};
		gridConfig.onRowClick = (e) => {
			$log.info('onRowClick', e);
			if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
				e.component.selectRows(e.key, false);
				if (gridDoubleClick(e)) {
					this.selectedCaType();
				}
			}
		};
		return gridConfig;
	}

	getCaTypeListGridColumns(lang: Map<string, string>): TipGridColumn[] {
		let columns: TipGridColumn[] = [
			{
				"alignment": 'center',
				"dataField": 'type',
				"caption":   lang["CA_TYPE"]
			},
			{
				"alignment": 'center',
				"dataField": 'typeDesc',
				"caption":   lang["CA_TYPE_DESCRIPTION"]
			}
		];
		return columns;
	}

	getLetterDataGridColumns(lang: Map<string, string>, letterFieldName: string): TipGridColumn[] {
		let columns: TipGridColumn[] = [
			{
				"alignment": 'center',
				"dataField": letterFieldName,
				"caption":   lang["LETTER"]
			},
			{
				"alignment": 'center',
				"dataField": 'lineQty',
				"caption":   lang["QTY"]
			},
			{
				"alignment": 'center',
				"dataField": 'canumber',
				"caption":   lang["CA"]
			},
			{
				"alignment": 'center',
				"dataField": '',
				"caption":   lang["STATUS"]
			}
		];
		return columns;
	}

	getLinkedCaRecordFromParentMapping(): ExtendedCaRecord {
		return {
			"caPn":                 this.params.parentRecord[this.params.propertyMap.get("caPn")] ? this.params.parentRecord[this.params.propertyMap.get("caPn")] : '',
			"caPnRev":              this.params.parentRecord[this.params.propertyMap.get("caPnRev")] ? this.params.parentRecord[this.params.propertyMap.get("caPnRev")] : '',
			"partDescription":      this.params.parentRecord[this.params.propertyMap.get("partDescription")] ? this.params.parentRecord[this.params.propertyMap.get("partDescription")] : '',
			"caSupplier":           this.params.parentRecord[this.params.propertyMap.get("caSupplier")] ? this.params.parentRecord[this.params.propertyMap.get("caSupplier")] : '',
			"siteCode":             this.params.parentRecord[this.params.propertyMap.get("siteCode")] ? this.params.parentRecord[this.params.propertyMap.get("siteCode")] : '',
			"workOrder":            this.params.parentRecord[this.params.propertyMap.get("workOrder")] ? this.params.parentRecord[this.params.propertyMap.get("workOrder")] : '',
			"caCommodity":          this.params.parentRecord[this.params.propertyMap.get("caCommodity")] ? this.params.parentRecord[this.params.propertyMap.get("caCommodity")] : '',
			"caContract":           this.params.parentRecord[this.params.propertyMap.get("caContract")] ? this.params.parentRecord[this.params.propertyMap.get("caContract")] : '',
			"caModelNumber":        this.params.parentRecord[this.params.propertyMap.get("caModelNumber")] ? this.params.parentRecord[this.params.propertyMap.get("caModelNumber")] : '',
			"caProject":            this.params.parentRecord[this.params.propertyMap.get("caProject")] ? this.params.parentRecord[this.params.propertyMap.get("caProject")] : '',
			"caPo":                 this.params.parentRecord[this.params.propertyMap.get("caPo")] ? this.params.parentRecord[this.params.propertyMap.get("caPo")] : '',
			"caQtyNc":              this.params.parentRecord[this.params.propertyMap.get("caQtyNc")] ? this.params.parentRecord[this.params.propertyMap.get("caQtyNc")] : 0,
			"caLotQty":             this.params.parentRecord[this.params.propertyMap.get("caLotQty")] ? this.params.parentRecord[this.params.propertyMap.get("caLotQty")] : 0,
			"caQtyInsp":            this.params.parentRecord[this.params.propertyMap.get("caQtyInsp")] ? this.params.parentRecord[this.params.propertyMap.get("caQtyInsp")] : 0,
			"caLn":                 this.params.parentRecord[this.params.propertyMap.get("caLn")] ? this.params.parentRecord[this.params.propertyMap.get("caLn")] : 0, //PO Line Number
			"releaseNum":           this.params.parentRecord[this.params.propertyMap.get("releaseNum")] ? this.params.parentRecord[this.params.propertyMap.get("releaseNum")] : 0,
			"mslLevel":             this.params.parentRecord[this.params.propertyMap.get("mslLevel")] ? this.params.parentRecord[this.params.propertyMap.get("mslLevel")] : '',
			"caPartCriticality":    this.params.parentRecord[this.params.propertyMap.get("caPartCriticality")] ? this.params.parentRecord[this.params.propertyMap.get("caPartCriticality")] : '',
			"caPriority":           this.params.parentRecord[this.params.propertyMap.get("caPriority")] ? this.params.parentRecord[this.params.propertyMap.get("caPriority")] : '',
			"modLinkSn":            this.params.parentRecord[this.params.propertyMap.get("modLinkSn")] ? this.params.parentRecord[this.params.propertyMap.get("modLinkSn")] : 0,
			"caLocation":           this.params.parentRecord[this.params.propertyMap.get("caLocation")] ? this.params.parentRecord[this.params.propertyMap.get("caLocation")] : '',
			"caFactoryCode":        this.params.parentRecord[this.params.propertyMap.get("caFactoryCode")] ? this.params.parentRecord[this.params.propertyMap.get("caFactoryCode")] : '',
			"fracasIdentifier":     this.params.parentRecord[this.params.propertyMap.get("fracasIdentifier")] ? this.params.parentRecord[this.params.propertyMap.get("fracasIdentifier")] : '',
			"caProgramcode":        this.params.parentRecord[this.params.propertyMap.get("caProgramCode")] ? this.params.parentRecord[this.params.propertyMap.get("caProgramCode")] : '',
			"caSummary":            this.params.parentRecord[this.params.propertyMap.get("caSummary")] ? this.params.parentRecord[this.params.propertyMap.get("caSummary")] : '',
			"caBuyer":              this.params.parentRecord[this.params.propertyMap.get("caBuyer")] ? this.params.parentRecord[this.params.propertyMap.get("caBuyer")] : '',
			"caSupPn":              this.params.parentRecord[this.params.propertyMap.get("caSupPn")] ? this.params.parentRecord[this.params.propertyMap.get("caSupPn")] : '',
			"mfgPartNumber":        this.params.parentRecord[this.params.propertyMap.get("mfgPartNumber")] ? this.params.parentRecord[this.params.propertyMap.get("mfgPartNumber")] : '',
			"caDrawNum":            this.params.parentRecord[this.params.propertyMap.get("caDrawNum")] ? this.params.parentRecord[this.params.propertyMap.get("caDrawNum")] : '',
			"caDrawRev":            this.params.parentRecord[this.params.propertyMap.get("caDrawRev")] ? this.params.parentRecord[this.params.propertyMap.get("caDrawRev")] : '',
			"workCenter":           this.params.parentRecord[this.params.propertyMap.get("workCenter")] ? this.params.parentRecord[this.params.propertyMap.get("workCenter")] : '',
			"planner":              this.params.parentRecord[this.params.propertyMap.get("planner")] ? this.params.parentRecord[this.params.propertyMap.get("planner")] : '',
			"lotNumber":            this.params.parentRecord[this.params.propertyMap.get("lotNumber")] ? this.params.parentRecord[this.params.propertyMap.get("lotNumber")] : '',
			"productGroup":         this.params.parentRecord[this.params.propertyMap.get("productGroup")] ? this.params.parentRecord[this.params.propertyMap.get("productGroup")] : '',
			"productSubgroup":      this.params.parentRecord[this.params.propertyMap.get("productSubgroup")] ? this.params.parentRecord[this.params.propertyMap.get("productSubgroup")] : '',
			"customerNumber":       this.params.parentRecord[this.params.propertyMap.get("customerNumber")] ? this.params.parentRecord[this.params.propertyMap.get("customerNumber")] : '',
			"salesOrderNumber":     this.params.parentRecord[this.params.propertyMap.get("salesOrderNumber")] ? this.params.parentRecord[this.params.propertyMap.get("salesOrderNumber")] : '',
			"salesOrderLineNumber": this.params.parentRecord[this.params.propertyMap.get("salesOrderLineNumber")] ? this.params.parentRecord[this.params.propertyMap.get("salesOrderLineNumber")] : '',
			"workSupervisor":       this.params.parentRecord[this.params.propertyMap.get("workSupervisor")] ? this.params.parentRecord[this.params.propertyMap.get("workSupervisor")] : '',
		};
	}

	cancelBeforeCreate(): void {
		if (this.cancelCreationUnlock) {
			this.cancelCreationUnlock.emit();
		}
	}

	openLinkedCaCreationPrompt(params: LinkedCaCreationParams): void {
		this.params = params;
		this.parentModule = this.params.currentModule;
        this.caTypeListGridConfig = this.getCaTypeListGridConfigs();
		this.createCa();
	}
}
