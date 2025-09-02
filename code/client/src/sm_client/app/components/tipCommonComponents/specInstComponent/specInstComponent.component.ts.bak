import { Component, Input, OnInit, ViewChild, ViewContainerRef } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SfeTipQaUiElement } from "../../shopFloorExecution/shopFloorExecution.types";
import { SpecInstWithDataSegmentsComponent } from "../specInstWithDataSegments/specInstWithDataSegments.component";
import { SpecInstWithNoDataSegmentComponent } from "../specInstWithNoDataSegment/specInstWithNoDataSegment.component";
import * as lodash from 'lodash';
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { DomSanitizer } from "@angular/platform-browser";

let specInstComponentScope: any;

@Component({
    selector: "spec-inst-component",
    templateUrl: "./specInstComponent.html",
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ],    
})
export class SpecInstComponent implements OnInit {

    instructionHtml: string; 
    @Input() screenName: string;
    @Input() parentScope: any;
    specInstWithDsComponents: SpecInstWithDataSegmentsComponent[] = [];
    customDataCaptureInstView: SfeTipQaUiElement[];
    customDataCalInstDataGrids: GridComponent[] = [];
    timeLapseInstDataGrids: GridComponent[] = [];

    @ViewChild("instDiv", {read: ViewContainerRef}) instDivViewContainerRef: ViewContainerRef;

    constructor(private sanitizer: DomSanitizer) {
        specInstComponentScope = this;
    }

    ngOnInit(): void {

    }

    generateInstructionView(instructionHtml: string): void {
        if(lodash.isEmpty(instructionHtml)) {
            return;
        }
        let index: number = instructionHtml.indexOf(`class="customElement"`);
        if(index < 0) {
            //no custom element
            this.insertNoDataSegmentInstructionElement(instructionHtml);
            return;
        }
        let firstPartBeforeCustomElement = instructionHtml.substring(0, index);
        let secondPartAfterCustomElement = instructionHtml.substring(index);
        let startIndexOfCustomElement = firstPartBeforeCustomElement.lastIndexOf("<span id");
        let endIndexOfCustomElement = secondPartAfterCustomElement.indexOf("</span>");
        let customElementHtml = instructionHtml.substring(startIndexOfCustomElement, firstPartBeforeCustomElement.length + endIndexOfCustomElement);
        if(startIndexOfCustomElement > 0) {
            let noDsInstructionBeforeThisCusEl = instructionHtml.substring(0, startIndexOfCustomElement);
            this.insertNoDataSegmentInstructionElement(noDsInstructionBeforeThisCusEl);
        }
        this.extractMatchingCustomElementFormHtmlAndInsertToView(customElementHtml);
        //+7 to skip the closing </span> tag
        this.generateInstructionView(instructionHtml.substring(firstPartBeforeCustomElement.length + endIndexOfCustomElement + 7))
    }

    insertNoDataSegmentInstructionElement(innerHtmlContent: string): void {
        let specInstWithNoDsCompRef = this.instDivViewContainerRef.createComponent(SpecInstWithNoDataSegmentComponent);
        specInstWithNoDsCompRef.instance.innerHtmlContent = this.sanitizer.bypassSecurityTrustHtml(innerHtmlContent);
    }

    extractMatchingCustomElementFormHtmlAndInsertToView(customElementHtmlString: string) {
        let startIndexForElementId: number = customElementHtmlString.indexOf("id=") + 4;
        //-2 to remove the space and the string quote in between id and class css property in the html element
        let endIndexForElementId: number = customElementHtmlString.indexOf(`class="customElement"`) - 2;
        let id: string = customElementHtmlString.substring(startIndexForElementId, endIndexForElementId);
        let customElementList = this.customDataCaptureInstView.filter(elem => elem.elementId as unknown as string == id);
        if(lodash.size(customElementList) > 0) {
            this.insertDataSegmentInstructionElement(customElementList);
        }
    }

    insertDataSegmentInstructionElement(customElementList: SfeTipQaUiElement[]): void {
        let specInstWithDataSegmentCompRef = this.instDivViewContainerRef.createComponent(SpecInstWithDataSegmentsComponent);
        specInstWithDataSegmentCompRef.instance.screenName = this.screenName;
        specInstWithDataSegmentCompRef.instance.parentScope = this.parentScope;
        specInstWithDataSegmentCompRef.instance.customElementList = customElementList;
        this.specInstWithDsComponents.push(specInstWithDataSegmentCompRef.instance);
    }

    clearViewContaienrRef(): void  {
        this.instDivViewContainerRef.clear();
    }

    getAllCustomDataCalcDataGrids(): GridComponent[] {
        this.customDataCalInstDataGrids = [];
        this.specInstWithDsComponents.forEach(specInstWithDsComp => {
            if(specInstWithDsComp.customDataCalInstDataGrids) {
                this.customDataCalInstDataGrids.push(...specInstWithDsComp.customDataCalInstDataGrids.toArray());
            }

        });
        return this.customDataCalInstDataGrids;
    }

    getAllTimeLapseDataGrids(): GridComponent[] {
        this.timeLapseInstDataGrids = [];
        this.specInstWithDsComponents.forEach(specInstWithDsComp => {
            if(specInstWithDsComp.sfeTimeLapseInstDataGrids) {
                this.customDataCalInstDataGrids.push(...specInstWithDsComp.sfeTimeLapseInstDataGrids.toArray());
            }

        });
        return this.timeLapseInstDataGrids;

    }

    buildSpecificInstructionView(customDataCaptureInstView: SfeTipQaUiElement[],  instructionHtml: string): void {
        this.customDataCaptureInstView = customDataCaptureInstView;
        this.instructionHtml = instructionHtml;
        this.generateInstructionView(instructionHtml);
    }

}

