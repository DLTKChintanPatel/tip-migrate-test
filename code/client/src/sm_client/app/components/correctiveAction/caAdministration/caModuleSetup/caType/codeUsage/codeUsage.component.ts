'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import CaTypeCommonController from '../caTypeCommonController';
import { CaTypeService } from '../caType.service';
import { CaTypeDomain } from '../caType.domain';
import { CaTypeCodeUsageService } from './codeUsage.service';
import { ProcessFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/processFindForm/processFindForm.component';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { firstValueFrom } from '../../../../../../utils/observableUtils';
import { StandardTextListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/standardTextListRequestDTO.model';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GStandardText } from 'src/sm_client/app/common/dataservice/domain/gStandardText.model';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from '../../../../../../utils/dxUtils/dxHtmlUtils';
import { TipZoomMemoFormComponent, ZoomElementDataType } from 'src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component';
import { showModal } from '../../../../../../utils/htmlComponentUtils';
import { UserData } from 'src/sm_client/app/common/user/user';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';import { TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';

@Component({
	selector: 'code-usage',
	templateUrl: './codeusage.html',
    standalone: true,
    imports: [
        CommonModule,
        TipAttachmentBarComponent,
        TipZoomMemoFormComponent,
        DxHtmlEditorModule,
        GridComponent,
        FormsModule,
        ProcessFindFormComponent,
        TipDownloadFileComponent
    ],    
})
export class CaTypeCodeUsage extends CaTypeCommonController implements OnInit, OnDestroy {
	caTypeCodeUsageService: CaTypeCodeUsageService;
	caTypeService: CaTypeService;
	domain: CaTypeDomain;
	angularDataService: AngularDataService;
	navigationService: NavigationService;
	standardTextGridContainer: string;
	standardTextGenericName: string;
	standardTextGridData: GStandardText[];
	standardTextRowData: GStandardText;
	standardTextGridConfig: TipGridConfig<any>;
	userData: UserData;
	fieldShowingStandardText: string;
	currentRowIndex: number;
	vari: any[];
	standardTextModalValue: string | undefined;
	standardTextAttachSettings: TipAttachmentSettings;
	disStdTextElement: any;

	@ViewChild("standardTextAttachment") standardTextAttachmentBar: TipAttachmentBarComponent;
	@ViewChild(ProcessFindFormComponent) processFindForm: ProcessFindFormComponent;
	@ViewChild("standardTextHtmlEditor") standardTextHtmlEditorComponent: DxHtmlEditorComponent;
	@ViewChild(TipZoomMemoFormComponent) zoomMemoFormComponent: TipZoomMemoFormComponent;

	constructor(caTypeCodeUsageService: CaTypeCodeUsageService,
		caTypeDomain: CaTypeDomain, caTypeService: CaTypeService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
		super("codeUsage", caTypeService, caTypeDomain, navigationService, tipSharedService, router);
		this.caTypeCodeUsageService = caTypeCodeUsageService;
		this.angularDataService = tipSharedService.angularDataService;
		this.domain = caTypeDomain;
		this.loadProcessCodeDescription();
		this.initAttachmentBars();
		this.disStdTextElement = {
			"id": "tadisstdtext",
			"isReadOnly": true,
			"dataSource": this,
			"bindValue": "standardTextModalValue"
		};
	}

	ngOnInit(): void {
		super.onInit();
		this.standardTextGridContainer = 'standardTextGridContainer';
		this.userData = this.angularDataService.getUser().getUserData();
		this.subscribeToEventQueueService(this.domain, "CA_TYPE_RECORD_CHANGED", () => {
			this.loadProcessCodeDescription();
		});
	}

	ngAfterViewInit(): void {
		this.setEditorConfig()
	}

	ngOnDestroy(): void {
		super.onDestroy();
	}

	setEditorConfig() {
		let editorConfig = getDefaultHtmlEditorConfig();
		editorConfig.height = 350;
		editorConfig.readOnly = true;
		editorConfig.bindingOptions = {
			"value": 'standardTextModalValue',
			"readOnly": 'true',
			"disabled": 'false'
		};

		editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
		setHtmlConfigToComponent(this.standardTextHtmlEditorComponent, editorConfig);
	}

	initAttachmentBars() {
		this.standardTextAttachSettings = {
			"isViewOnly": true,
			"moduleType": "G",
			"canInsertAttachment": true,
			"maxAttachmentSize": 0,
			"allowProprietary": false,
			"canShowProprietary": false,
			"businessUnit": "",
			"attachmentGrp": 0,
			"viewingDoc": false
		};
		this.setupAttachBars(this.standardTextAttachSettings);
	}

	setupAttachBars(settings) {
		let userData = this.userData;
		settings.canInsertAttachment = (userData.businessUnitObj.attachmentInsert == "T");
		settings.maxAttachmentSize = userData.setupObj.maxAttachmentSize;
		settings.allowProprietary = (userData.consolidatedSecurityGroup.allowProprietaryAttachments == "T");
		settings.canShowProprietary = (userData.businessUnitObj.proprietaryAttachments == "T");
		if (!settings.businessUnit) {
			settings.businessUnit = userData.businessUnit;
		}
	}
	loadProcessCodeDescription() {
		if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.forceProcessDis && !this.domain.currentSelectedRecord.forceProcessDiscription) {
			let params = {
				"businessUnit": this.domain.currentSelectedRecord.businessUnit,
				"useCaToProcess": 'F'
			};

			this.caTypeCodeUsageService.getCaProcessCodeListForCodeUsage(params).subscribe(data => {
				if (data?.message) {
					let warningMessage = this.getVariMessage(data.message);;
					this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
				} else {
					if (data?.processCodeList != null && data.processCodeList.length > 0) {
						let processCode = data.processCodeList.find(item => item.processCode == this.domain.currentSelectedRecord.forceProcessDis);
						if (processCode) {
							this.domain.currentSelectedRecord.forceProcessDiscription = processCode.processDesc;
						}
					}
				}
			});
		}
	}

	openProcessCodeFindForm() {
		this.processFindForm.showFindForm();
	}

	processCodeClickedOk(selectedRows) {
		if (selectedRows && selectedRows[0] && selectedRows[0].processCode) {
			this.domain.currentSelectedRecord.forceProcessDis = selectedRows[0].processCode;
			this.domain.currentSelectedRecord.forceProcessDiscription = selectedRows[0].processDesc;
			this.dataModified();
		}
	}

	async validateStandardTextOnBlur(dataField: string): Promise<void> {
		const shortDesc = this.domain.currentSelectedRecord.caTypeExt[dataField];
		if (isNullOrEmpty(shortDesc)) {
			return;
		}
		const standardTextList = await this.getStandardTextList(dataField, shortDesc);
		if (!standardTextList?.length) {
			this.showMessageBox('INVALID_STANDARD_TEXT_DESCRIPTION', this.enums.MESSAGE_DIALOG_BOX.OK);
		}
	}

	async getStandardTextList(dataField: string, shortDesc?: string): Promise<GStandardText[]> {
		let params: StandardTextListRequestDTO = {
			"standardText": {
				"appliesToCaDiscrepancy": dataField == 'discrepancyDesc' ? 'T' : undefined,
				"appliesToCaFollowup": dataField == 'followUpDesc' ? 'T' : undefined,
				"businessUnit": this.userData.businessUnit,
				"RStatus": 'A',
				"shortDesc": shortDesc
			},
			"businessUnit": this.userData.businessUnit,
			"rStatus": 'A'
		};
		const data = await firstValueFrom(this.caTypeCodeUsageService.getStandardTextList(params));
		// TODO: Fix hlog usage - $log.info('Received: ', data);
		if (data?.message) {
			this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
		}
		return data?.standardTextList;
	}

	async showStandardText(dataField: string): Promise<void> {
		showModal('#standardTextSelect');
        this.fieldShowingStandardText = dataField;
        this.standardTextGridConfig = this.getStandardTextGridConfig();
		this.standardTextGridData = await this.getStandardTextList(dataField);
    }

	standardTextGridClickOK() {
		if (this.standardTextGridData.length > 0 && this.fieldShowingStandardText) {
			if (this.isDataFieldInCaExt(this.fieldShowingStandardText)) {
				this.domain.currentSelectedRecord.caTypeExt[this.fieldShowingStandardText] = this.standardTextRowData.shortDesc;
				let tableFieldName = this.getStandardTextTableFieldName(this.fieldShowingStandardText);
				this.domain.currentSelectedRecord.caTypeExt[tableFieldName] = 'GStandardText';
				this.dataModified();
			}
		}
	}

	getStandardTextGridConfig() {
		let gridConfig = GridComponent.getGridDefaultConfig(this.standardTextGridContainer);
		gridConfig.columns = this.getStandardTextGridColumns(this.vari[0]);
		let superOnContentReady = gridConfig.onContentReady;
		gridConfig.onContentReady = (e) => {
			// TODO: Fix hlog usage - $log.info('onContentReady');
			superOnContentReady(e);
			e.component.selectRowsByIndexes([0]);
			let keys = e.component.getSelectedRowKeys();
			if (keys && keys.length > 0) {
				``
				this.standardTextRowData = keys[0];
				this.currentRowIndex = 0;
				this.getStandardTextMemo(keys[0]);
			}
		};
		gridConfig.paging = {
			"pageSize": 3
		};
		gridConfig.onSelectionChanged = (e) => {
			// TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
			if (e && e.selectedRowsData[0]) {
				this.getStandardTextMemo(e.selectedRowsData[0]);
			}
		};
		gridConfig.onRowClick = (e) => {
			// TODO: Fix hlog usage - $log.info('onRowClick', e);
			if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
				this.standardTextRowData = e.data;
				this.currentRowIndex = e.rowIndex;
				if (gridDoubleClick(e)) {
					setTimeout(() => {
						this.standardTextGridClickOK();
					}, 0);
				}
			}
		};
		gridConfig.export = {
			"enabled": false
		};
		return gridConfig;
	}

	getStandardTextMemo(selectedRowData: GStandardText): void {
		let standardTextMemoReqDto = {
			"moduleType": 'G',
			"rStatus": "A",
			"mtsn": selectedRowData.standardTextMtsn,
			"businessUnit": selectedRowData.businessUnit
		};
		if (standardTextMemoReqDto.mtsn != null && standardTextMemoReqDto.mtsn != 0) {
			this.caTypeCodeUsageService.getMemoText(standardTextMemoReqDto)
				.subscribe(data => {
					this.standardTextModalValue = data?.text;
				});
		} else {
			this.standardTextModalValue = '';
		}
		this.standardTextAttachSettings.businessUnit = selectedRowData.businessUnit;
		this.standardTextAttachSettings.attachmentGrp = selectedRowData.attachmentGrp || 0;
	}

	openZoomMemoForm(element) {
		let zoomElement: ZoomElementDataType = element;
		this.zoomMemoFormComponent.openZoomMemoForm(zoomElement);
	}

	isDataFieldInCaExt(dataField) {
		return dataField == 'discrepancyDesc' || dataField == 'followUpDesc';
	}

	getStandardTextTableFieldName(dataField) {
		return dataField + 'Table';
	}

	getStandardTextGridColumns(lang) {
		let columns: Array<TipGridColumn> = [
			{
				"alignment": 'center',
				"dataField": 'shortDesc',
				"dataType": 'string',
				"caption": lang.STANDARD_TEXT_CODE
			},
			{
				"alignment": 'center',
				"dataField": 'businessUnit',
				"dataType": 'string',
				"caption": lang.BUSINESS_UNIT
			}
		];
		return columns;
	}

}
