import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: Replacing UI-Router with NavigationService
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { ChLetterTypeCommonController } from "../chLetterTypeCommon.controller";
import { ChLetterTypeDomain } from "../chLetterType.domain";
import { ChLetterTypeIntroductionService } from "./chLetterTypeIntroduction.service";
import { triStateCheckBoxToggled } from "src/sm_client/app/utils/dxUtils/dxCheckboxUtils";
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from "src/sm_client/app/utils/dxUtils/dxHtmlUtils";
import { DxHtmlEditorComponent } from "devextreme-angular";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";

@Component({
    selector: 'ch-letter-type-introduction',
    templateUrl: './chLetterTypeIntroduction.html',
    standalone: true,
    imports: [
        CommonModule,
        DxHtmlEditorModule,
        DxCheckBoxModule,        FormsModule
    ],    
})

export class ChLetterTypeIntroduction extends ChLetterTypeCommonController implements OnInit, OnDestroy, AfterViewInit{
    chLetterTypeIntroductionService: ChLetterTypeIntroductionService;
    angularDataService: AngularDataService;
    domain: ChLetterTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    memoLoading: boolean;
    memoText: string;

    @ViewChild("htmlEditor") htmlEditor: DxHtmlEditorComponent;

    constructor(chLetterTypeIntroductionService: ChLetterTypeIntroductionService, angularDataService: AngularDataService, chLetterTypeDomain: ChLetterTypeDomain,
                messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("chLetterTypeIntroduction", angularDataService, navigationService, chLetterTypeDomain, tipSharedService, router);
        this.chLetterTypeIntroductionService = chLetterTypeIntroductionService;
        this.angularDataService = angularDataService;
        this.domain = chLetterTypeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
        
        if (this.domain.loadIntroductionMemo) {
            this.loadAllMemoText();
        }
    }

    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
            this.loadAllMemoText();
        });

        this.subscribeToEventQueueService(this.domain, "RECORD_DELETE", () => {
            this.loadAllMemoText();
        });

        this.subscribeToEventQueueService(this.domain, "SAVE_CHANGES", () => {
            this.loadAllMemoText();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
    
    ngAfterViewInit() : void {
        this.setEditorConfig();
    }

    setEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    if(!this.memoLoading) {
                        this.valueChanged();
                    }
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.htmlEditor, editorConfig);
    }

    loadAllMemoText() {
        this.domain.loadIntroductionMemo = false;
        this.loadMemoText(this.domain.modifiedRecord.introductionMtsn, 'modifiedIntroductionText', 'originalIntroductionText', this.domain.modifiedRecord.chLetterType);
    }

    loadMemoText(mtsn, modifiedName, originalName, chLetterType) {
        this.getMemoText(mtsn).then(res => {
            if (this.domain.modifiedRecord.chLetterType == chLetterType) {
                setTimeout(() => {
                    this.domain[modifiedName] = res;
                    this.domain[originalName] = res;
                }, 0);
            }
        }).catch(err => {
            this.messageDialogBoxService.show(err, this.enums.MESSAGE_DIALOG_BOX.OK);
        });
    }

    getMemoText(mtsn) {
        if (!mtsn) {
            return new Promise((resolve) => {
                resolve('');
            });
        }
        return new Promise((res, rej) => {
            if (this.domain.currentSelectedRecord) {
                let chMemoTextRequestDTO : MemoRequestDTO = {
                    "moduleType":   "CH",
                    "rStatus":      "A",
                    "mtsn":         mtsn,
                    "businessUnit": this.domain.currentSelectedRecord.businessUnit
                };
                if (chMemoTextRequestDTO.mtsn != null && chMemoTextRequestDTO.mtsn != 0) {
                    this.chLetterTypeIntroductionService.getMemoText(chMemoTextRequestDTO).subscribe(data => {
                        if (data.message) {
                            rej(this.vari[0][data.message] ? this.vari[0][data.message] : data.message);
                        } else {
                            res(data.memoHtml);
                        }
                    });
                } else {
                    res('');
                }
            } else {
                res('');
            }
        });
    }
}// Missing CommonModule export
