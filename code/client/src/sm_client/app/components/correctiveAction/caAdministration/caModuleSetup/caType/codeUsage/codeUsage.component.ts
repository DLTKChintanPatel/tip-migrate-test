// LINT_TAG 6A63B3F1725B22D190618D968A8B43E2677D32BB4B70A3FD534BF8964E3BA1C6
'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import $log from 'hlog';
import { AngularDataService } from '../../../../../../common/dataservice/angularDataService.service';
import { UIRouter } from '@uirouter/angular';
import CaTypeCommonController from '../caTypeCommonController';
import { CaTypeService } from '../caType.service';
import { CaTypeDomain } from '../caType.domain';
import { CaTypeCodeUsageService } from './codeUsage.service';
import { ProcessFindFormComponent } from '../../../../../common/findFormAngular/processFindForm/processFindForm.component';
import { isNullOrEmpty } from '../../../../../../utils/objectUtils';
import { firstValueFrom } from '../../../../../../utils/observableUtils';
import { CaStdLinesRequestDTO } from '../../../../../../common/dataservice/dto/caStdLinesRequestDTO.model';
import { StandardTextListRequestDTO } from '../../../../../../common/dataservice/dto/standardTextListRequestDTO.model';
import { GridComponent, gridDoubleClick } from '../../../../../tipBasicComponents/grid/grid.component';
import { TipGridColumn, TipGridConfig } from '../../../../../tipBasicComponents/grid/grid.types';
import { GStandardText } from '../../../../../../common/dataservice/domain/gStandardText.model';
import { TipAttachmentBarComponent, TipAttachmentSettings } from '../../../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from '../../../../../../utils/dxUtils/dxHtmlUtils';
import { TipZoomMemoFormComponent, ZoomElementDataType } from '../../../../../common/tipZoomMemoForm/tipZoomMemoForm.component';
import { showModal } from '../../../../../../utils/htmlComponentUtils';


@Component({
	selector: 'code-usage',
	templateUrl: './codeusage.html'
})
export class CaTypeCodeUsage extends CaTypeCommonController implements OnInit, OnDestroy {
	caTypeCodeUsageService: CaTypeCodeUsageService;
	caTypeService: CaTypeService;
	domain: CaTypeDomain;
	angularDataService: AngularDataService;
	uiRouter: UIRouter;
	standardTextGridContainer: string;
	standardTextGenericName: string;
	standardTextGridData: GStandardText[];
	standardTextRowData: GStandardText;
	standardTextGridConfig: TipGridConfig<any>;
	userData: any;
	shouldCheckNextTable: boolean;
	fieldShowingStandardText: string;
	caStdLineStandardTextRecordNumber: number;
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
		caTypeDomain: CaTypeDomain, caTypeService: CaTypeService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
		super("codeUsage", caTypeService, caTypeDomain, uiRouter, tipSharedService);
		this.caTypeCodeUsageService = caTypeCodeUsageService;
		this.angularDataService = tipSharedService.angularDataService;
		this.domain = caTypeDomain;
		this.caStdLineStandardTextRecordNumber = 0;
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

	validateStandardTextOnBlur(dataField) {
		let messagenum = this.domain.currentSelectedRecord.caTypeExt[dataField];
		if (!isNullOrEmpty(messagenum)) {
			this.shouldCheckNextTable = true;
			this.validateStandardTextFromGStandardText(messagenum).then(() => {
				if (this.shouldCheckNextTable) {
					this.validateStandardTextFromCaStdLines(messagenum);
				}
			});
		}
	}

	async validateStandardTextFromGStandardText(messagenum) {
		let params: StandardTextListRequestDTO = {
			"standardText": {
				"appliesToCaDiscrepancy": 'T',
				"businessUnit": this.userData.businessUnit,
				"RStatus": 'A',
				"shortDesc": messagenum
			},
			"businessUnit": this.userData.businessUnit,
			"rStatus": 'A'
		};
		const data = await firstValueFrom(this.caTypeCodeUsageService.getStandardTextList(params))
		$log.info('Received: ', data);
		if (data?.message) {
			this.uiRouter.stateService.go('error', { "data": data.message });
		} else {
			let gStandardTextList = data?.standardTextList;
			if (gStandardTextList && gStandardTextList.length > 0) {
				this.shouldCheckNextTable = false;
			}
		}
	}

	async validateStandardTextFromCaStdLines(messagenum) {
		let params: CaStdLinesRequestDTO = {
			"businessUnit": this.userData.businessUnit,
			"caType": this.domain.currentSelectedRecord.type,
			"useCaToStdText": this.domain.currentSelectedRecord.useCaToStdText,
			"messagenum": messagenum
		};

		const data = await firstValueFrom(this.caTypeCodeUsageService.getStandardText(params))
		$log.info('Received: ', data);
		if (data?.message) {
			this.uiRouter.stateService.go('error', { "data": data.message });
		} else {
			let caStdLinesStandTextList = data?.standardTexts;
			if (!caStdLinesStandTextList || caStdLinesStandTextList.length == 0) {
				let warningMessage = this.vari[0].INVALID_STANDARD_TEXT_DESCRIPTION;
				this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
			} else {
				this.shouldCheckNextTable = false;
			}
		}
	}

	showStandardText(dataField) {
        this.fieldShowingStandardText = dataField;
        this.standardTextGridConfig = this.getStandardTextGridConfig();
        let params: CaStdLinesRequestDTO = {
            "businessUnit":   this.userData.businessUnit,
            "caType":         this.domain.currentSelectedRecord.type,
            "useCaToStdText": this.domain.currentSelectedRecord.useCaToStdText
        };

        this.caTypeCodeUsageService.getStandardText(params)
            .subscribe( data => {
                $log.info( 'Received: ', data );
                if ( data?.message ) {
                    this.uiRouter.stateService.go( 'error', { "data": data.message } );
                } else {
                    this.standardTextGridData = data?.standardTexts;
                    this.caStdLineStandardTextRecordNumber = this.standardTextGridData
                        ? this.standardTextGridData.length
                        : 0;
                    let params1: StandardTextListRequestDTO = {
                        "standardText": {
                            "appliesToCaDiscrepancy": 'T',
                            "businessUnit":           this.userData.businessUnit,
                            "RStatus":                'A'
                        },
                        "businessUnit": this.userData.businessUnit,
                        "rStatus":      'A'
                    };

                    this.caTypeCodeUsageService.getStandardTextList(params1).subscribe(data1 => {
                        if ( data1?.message ) {
                            this.uiRouter.stateService.go( 'error', { "data": data1.message } );
                        } else if(data1?.standardTextList){
                            for (let standardText of data1.standardTextList) {
                                if (standardText.appliesToCaDiscrepancy == 'T') {
                                    //Avoid duplicate insertions into the array
                                    if (!this.standardTextGridData.some(e => (
                                        e.messagenum === standardText.shortDesc &&
                                            e.businessUnit === standardText.businessUnit))) {
                                        this.standardTextGridData.push({
                                            "moduleType":             "G",
                                            "messagenum":             standardText.shortDesc,
                                            "standMessMtsn":          standardText.standardTextMtsn,
                                            "attachmentGrp":          standardText.attachmentGrp,
                                            "attachmentGrpTemmplate": standardText.attachmentGrpTemplate,
                                            "businessUnit":           standardText.businessUnit
                                        });
									
                                    }
                                }
                            }
                        }
                    });
                }
            } );
			showModal('#standardTextSelect');
    }

	standardTextGridClickOK() {
		if (this.standardTextGridData.length > 0 && this.fieldShowingStandardText) {
			if (this.isDataFieldInCaExt(this.fieldShowingStandardText)) {
				this.domain.currentSelectedRecord.caTypeExt[this.fieldShowingStandardText] = this.standardTextRowData.messagenum;
				let tableFieldName = this.getStandardTextTableFieldName(this.fieldShowingStandardText);
				let tableName = this.getStandardTextTableName();
				this.domain.currentSelectedRecord.caTypeExt[tableFieldName] = tableName;
				this.dataModified();
			}
		}
	}

	getStandardTextGridConfig() {
		let gridConfig = GridComponent.getGridDefaultConfig(this.standardTextGridContainer);
		gridConfig.columns = this.getStandardTextGridColumns(this.vari[0]);
		let superOnContentReady = gridConfig.onContentReady;
		gridConfig.onContentReady = (e) => {
			$log.info('onContentReady');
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
			$log.info('onSelectionChanged', e);
			if (e && e.selectedRowsData[0]) {
				this.getStandardTextMemo(e.selectedRowsData[0]);
			}
		};
		gridConfig.onRowClick = (e) => {
			$log.info('onRowClick', e);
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

	getStandardTextMemo(selectedRowData) {
		let standardTextMemoReqDto = {
			"moduleType": selectedRowData.moduleType || "CA",
			"rStatus": "A",
			"mtsn": selectedRowData.standMessMtsn,
			"businessUnit": selectedRowData.businessUnit
		};
		if (standardTextMemoReqDto.mtsn != null && standardTextMemoReqDto.mtsn != 0) {
			this.caTypeCodeUsageService.getMemoText(standardTextMemoReqDto)
				.subscribe(data => {
					data = data;
					this.standardTextModalValue = data?.text;
				});
		} else {
			this.standardTextModalValue = '';
		}
		this.standardTextAttachSettings.businessUnit = selectedRowData.businessUnit;
		this.standardTextAttachSettings.moduleType = selectedRowData.moduleType || "CA";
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

	getStandardTextTableName() {
		let tableName = '';

		if (this.isFromCaStdLines()) {
			tableName = 'CaStdLines';
		} else {
			tableName = 'GStandardText';
		}
		return tableName;
	}

	isFromCaStdLines() {
		return this.currentRowIndex < this.caStdLineStandardTextRecordNumber;
	}

	getStandardTextGridColumns(lang) {
		let columns: Array<TipGridColumn> = [
			{
				"alignment": 'center',
				"dataField": 'messagenum',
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
