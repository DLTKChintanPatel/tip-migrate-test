import { ElementRef, Renderer2 } from "@angular/core";
import { SfeTipQaUiElement } from "../components/shopFloorExecution/shopFloorExecution.types";
import { AngularDataService } from "../common/dataservice/angularDataService.service";
import lodash from 'lodash';
import { isNullOrEmpty, objectIsEmpty } from "./objectUtils";

export function makeModalResizableAndDraggable(selector: string | HTMLElement) {
    ($(selector as any).find('.modal-content') as any).resizable({ "minWidth": 400, "handles": 'e' });
    ($(selector as any).find('.modal-dialog') as any).draggable({ "handle": '.modal-header' });
    $(selector as any).on('show.bs.modal', function () {
        $(this).find('.modal-body').css({
            'max-height': '100%'
        });
    });
}

export function makeAllTipUsedModalResizableAndDraggable() {
    const tipUsedModalSelected = ["div.modal","div.modal2","div.modal3"];
    tipUsedModalSelected.forEach(makeModalResizableAndDraggable)
}

export function showModal(selector: string | HTMLElement) {
    ($(selector as any) as any).modal('show')
}

export function hideModal(selector: string | HTMLElement) {
    ($(selector as any) as any).modal('hide')
}

//When findform is open form such a screen where background tab is not implemented as Component.
//Then tab of opened findform closes the tab of the background. So, to keep background tab opened we are displaying that particular element by using this method.
export function unhideBackgroundTab(tabElementId) {
    let tabElement = $('#' + tabElementId);
    setTimeout(() => {
        tabElement.css({
            'display': 'block'
        });
    }, 0);
}

export function showTabContent(element: any) {
    addClassToElement(element, "active");
    ($(element) as any).css("display", "block");
}

export function hideTab(tabElement: any, menuItemElement: any) {
    hideTabContent(tabElement);
    removeClassFromElement(menuItemElement, 'active');
}

export function showTab(tabElement: any, menuItemElement: any) {
    showTabContent(tabElement);
    addClassToElement(menuItemElement, 'active');
}


export function hideTabContent(element: any) {
    removeClassFromElement(element, "active");
    ($(element) as any).css("display", "none");
}

export function addClassToElement(element: any, className: string) {
    ($(element) as any).addClass(className);
}

export function removeClassFromElement(element: any, className: string) {
    ($(element) as any).removeClass(className);
}

/**
 * Remove tabIndex property from all the modal that has negative tabIndex. One must call the returned function when the effect is no longer needed.
 *
 * @returns function to restore all the modals negative tabIndex from which tabIndex was removed
 */
export function removeNegativeTabIndexFromExistingModals() {
    // the default tab index for uibModal is -1.
    // If there is some opened modal with tab index
    // then no input element in uibModal can be focused
    // To resolve this, we are removing the tabIndex attributes from them
    // and will restore them later when the modal get closed
    const tabIndexedElements = $('.modal:visible[tabIndex=-1]');
    tabIndexedElements.removeAttr('tabindex');
    return () => {
        tabIndexedElements.attr('tabindex', -1);
    }
}

export function openTabFunction(evt, idName, specificTab?, specificTabLinks?) {
    console.log(evt, idName);
    if (!document.getElementById(idName + "Tab") || !document.getElementById(idName + "Tab").className.includes("disabled")) {
        var i, tabcontent, tablinks;
        if(specificTab) {
            tabcontent = document.getElementsByClassName(specificTab);
        } else {
            tabcontent = document.getElementsByClassName("tabcontent");
        }
        for (i = 0; i < tabcontent.length; i++) {
            tabcontent[i].style.display = "none";
        }
        if (specificTabLinks) {
            tablinks = document.getElementsByClassName(specificTabLinks);
        }
        if (!specificTabLinks || tablinks == null || tablinks.length == 0) {
            tablinks = document.getElementsByClassName("tablinks");
        }
        for (i = 0; i < tablinks.length; i++) {
            tablinks[i].className = tablinks[i].className.replace(" active", "");
            tablinks[i].className = tablinks[i].className.replace("active", "");
            tablinks[i].style.height = "";
        }
        document.getElementById(idName).style.display = "block";

        $("#" + idName + "Tab").css("height", "40px");
        $("#" + idName + "Tab").addClass("active");

        evt.target.style.height = "40px";
        if (evt.currentTarget) {
            evt.currentTarget.className += " active";
        }
    }
}

export function removeDataSegmentElementFromEditor(id: string | number, renderer: Renderer2, tinyMceEditorElem?: any) {
    //let htmlElem = document.getElementById(id as string);
    let htmlElem = tinyMceEditorElem.getDoc().getElementById(id as string);
    while(htmlElem) {
        // let htmlElem = this.elementRef.nativeElement.querySelector('#element'+elem.id);
        renderer.removeChild(htmlElem.parentNode, htmlElem);
        htmlElem.remove();
        //htmlElem = document.getElementById(id as string);
        htmlElem = tinyMceEditorElem.getDoc().getElementById(id as string);
    }
}

export function addSingleCustomElementToEditor(parentSummernoteEditorElement: any, customElements: SfeTipQaUiElement[], elementId: string | number, newSegment: boolean, angularDataService: AngularDataService, renderer: Renderer2, parentScope: any,
    screenName: string, parentSummernoteEditorElementId: string, tinyMceEditorElem?: any) {
    angularDataService.setSpecificInstructionScopeForRenderingDs(parentScope);
    let spanId: string = "" + elementId + "";
    if(newSegment) {
        let dsSpanElement = renderer.createElement('span');
        renderer.setAttribute(dsSpanElement, "id", spanId);
        renderer.setAttribute(dsSpanElement, "class", "customElement");
        renderer.setAttribute(dsSpanElement, "contenteditable", "false");

        let htmlCode = '<p>' + dsSpanElement.outerHTML + '</p><br>';
        //$(parentSummernoteEditorElementId).summernote('pasteHTML', htmlCode);

        //if (tinyMceEditorElem != null) {
            tinyMceEditorElem.execCommand('mceInsertContent', false, htmlCode);
        //}
    }
    // let htmlCode = '<br><span id="element' + elementToView.id + '" class="customElement" contenteditable="false" [(ngModel)]="input" >';
    // parentScope.specificInstructionRecord.specificInstruction = parentScope.specificInstructionRecord.specificInstruction + htmlCode;
    // $('#summernote').summernote('pasteHTML', htmlCode);
    // const parent = parentScope.elementRef.nativeElement.querySelector('.note-editable');
    // const child = renderer.createElement('div');
    // renderer.setProperty(child, 'innerHTML', htmlCode);
    // const appendedChild = parent.appendChild(child);

    // let dsSpanElementInstance = parentScope.elementRef.nativeElement.querySelector("#"+spanId);
    //let dsSpanElementInstance = document.getElementById(spanId);
    let dsSpanElementInstance = tinyMceEditorElem.getDoc().getElementById(spanId);
    // renderer.setAttribute(childElement, 'input', JSON.stringify(parentScope.inputObj));
    // dsSpanElementInstance.appendChild(childElement);
    const instWithDsElement = renderer.createElement("spec-inst-with-ds-element");
    renderer.setAttribute(instWithDsElement, 'screen-name', screenName);
    renderer.setAttribute(instWithDsElement, 'custom-element-list', JSON.stringify(customElements));
    renderer.setAttribute(instWithDsElement, 'lang', JSON.stringify(parentScope.vari[0]));
    dsSpanElementInstance.appendChild(instWithDsElement);
    renderer.listen(instWithDsElement, 'deleteSegmentClicked', (event: any) => {
        parentScope.deleteElement(event?.detail);
    });

    setTimeout(() => {
        createNewLineAndMoveCursor();
    }, 300);
}

export function addElementsToEditor(parentSummernoteEditorElement: any, customElements: SfeTipQaUiElement[], angularDataService: AngularDataService, renderer: Renderer2, parentScope: any,
    screenName: string, dividedHtmlStrings: string[], customElementSpanIds: number[], tinyMceEditorElem?: any) {
    angularDataService.setSpecificInstructionScopeForRenderingDs(parentScope);
    let j=0;
    //let tinyMCEElem = tinyMceEditorElem.getBody().getElementsByClassName('mce-content-body');
    for (let i=0; i < dividedHtmlStrings.length; i++) {
        const tempDiv = renderer.createElement('div');
        renderer.setProperty(tempDiv, 'innerHTML', dividedHtmlStrings[i]);
        while (tempDiv.childNodes.length != 0) {
            const htmlnode = tempDiv.childNodes[0];
            //parentSummernoteEditorElement.appendChild(htmlnode);
            //tinyMceEditorElem.appendChild(htmlnode);
            // let htmlnodeStr = htmlnode.outerHTML;
            // tinyMceEditorElem.execCommand('mceInsertContent', false, htmlnodeStr);
            //renderer.appendChild(tinyMCEElem, htmlnode);
            tinyMceEditorElem.dom.add(tinyMceEditorElem.getBody(), htmlnode);
        }

        if (j < customElementSpanIds.length) {
            let element = customElements.filter(element => element.id == customElementSpanIds[j]);

            if (!objectIsEmpty(element)) {
                let spanId: string = "" + element[0].id + "";

                let dsSpanElement = renderer.createElement('span');
                renderer.setAttribute(dsSpanElement, "id", spanId);
                renderer.setAttribute(dsSpanElement, "class", "customElement");
                renderer.setAttribute(dsSpanElement, "contenteditable", "false");

                let ptag = renderer.createElement('p');
                ptag.appendChild(dsSpanElement);
                //parentSummernoteEditorElement.appendChild(ptag);
                // let ptagStr = ptag.outerHTML;
                // tinyMceEditorElem.execCommand('mceInsertContent', false, ptagStr);
                //tinyMceEditorElem.appendChild(ptag);
                //renderer.appendChild(tinyMCEElem, ptag);
                tinyMceEditorElem.dom.add(tinyMceEditorElem.getBody(), ptag);

                //let dsSpanElementInstance = document.getElementById(spanId);
                let dsSpanElementInstance = tinyMceEditorElem.getDoc().getElementById(spanId);

                const instWithDsElement = renderer.createElement("spec-inst-with-ds-element");
                renderer.setAttribute(instWithDsElement, 'screen-name', screenName);
                let cusArray = [];
                cusArray.push(element[0]);
                renderer.setAttribute(instWithDsElement, 'custom-element-list', JSON.stringify(cusArray));
                renderer.setAttribute(instWithDsElement, 'lang', JSON.stringify(parentScope.vari[0]));
                dsSpanElementInstance.appendChild(instWithDsElement);
                renderer.listen(instWithDsElement, 'deleteSegmentClicked', (event: any) => {
                    parentScope.deleteElement(event?.detail);
                });
            }

            j++;
        }

        const breakLine = renderer.createElement("br");
        //renderer.appendChild(tinyMCEElem, breakLine);
        //parentSummernoteEditorElement.appendChild(breakLine);
        // let breakLineStr = breakLine.outerHTML;
        // tinyMceEditorElem.execCommand('mceInsertContent', false, breakLineStr);
        //tinyMceEditorElem.appendChild(breakLine);
        tinyMceEditorElem.dom.add(tinyMceEditorElem.getBody(), breakLine);
    }
}

export function getSummernoteEditorHtmlElement(elementRef: ElementRef): any {
    let parentSummernoteHtmlEditor = elementRef.nativeElement.querySelector('.note-editable');
    return parentSummernoteHtmlEditor;
}

export function getTinyMCEEditorHtmlElement(tinyMceEditorElem: any): any {
    let parentTinyMCEHtmlEditor = tinyMceEditorElem.getBody();
    return parentTinyMCEHtmlEditor;
}

export function removeSpanElementIfRedundant(htmlContent: string, id: string | number, alreadyMarkedRedundantIds: any[], customDataCaptureView: SfeTipQaUiElement[]): boolean {
    let needToRemoveSpan: boolean = false;
    if(alreadyMarkedRedundantIds.includes(id)) {
        needToRemoveSpan = true;
    } else {
        let correspondingElInCustomArray = customDataCaptureView.filter(element => element.id == id);
        if(lodash.isEmpty(correspondingElInCustomArray)) {
            needToRemoveSpan = true;
        }
    }
    if(needToRemoveSpan) {
        let targetString = "id="+ id + "";
        let index = htmlContent.indexOf(targetString);
        let firstPartBeforeCustomElement = htmlContent.substring(0, index);
        let secondPartAfterCustomElement = htmlContent.substring(index);
        let startIndexOfCustomElement = firstPartBeforeCustomElement.lastIndexOf("<span");
        let endIndexOfCustomElement = secondPartAfterCustomElement.indexOf("</span>");
        let customElementHtml = htmlContent.substring(startIndexOfCustomElement, firstPartBeforeCustomElement.length + endIndexOfCustomElement);
        htmlContent = htmlContent.replace(customElementHtml, "");
        return true;
    }
    return false;
}

export function cleanInstructionEditor(elementRef: ElementRef) {
    let parentSummernoteEditorElement = getSummernoteEditorHtmlElement(elementRef);

    // When the component loads for the first time, the elementRef property doesn't contain the reference to the summerNote element.
    // In these types of cases we would use the jQuery and directly access the 'note-editable' class of the summerNote Element.
    if(!parentSummernoteEditorElement) {
        parentSummernoteEditorElement = $('.note-editable')[0];
    }

    //parentSummernoteEditorElement.innerHTML = '';

    return parentSummernoteEditorElement;
}

export function cleanTinyMCEEditor(tinymceEditor: any) {
    if (tinymceEditor && tinymceEditor.editor) {
        // Access the TinyMCE editor instance and clear its content
        const editorInstance = tinymceEditor.editor;
        editorInstance.setContent('');
    }
}

/*
    The purpose of this method is to divide a html string into multiple segments based on the '<span>' element.
    For example, we have a html string like following:

    "<p>te</p><span id="1"></span><p>s</p><span id="2"><span id="3"></span></span><p>t</p>"

    So this method will divide the html string into multiple segments based on the '<span>' element and push those segments into instructionStringsPartionedBySpan.
    instructionStringsPartionedBySpan will look like following after execution of this method:

    instructionStringsPartionedBySpan = ["<p>te</p>", "<p>s</p>", "<p>t</p>"]

    Another purpose of this method is to also get the outer spans' ids and store them into customElementSpanIds.
    customElementSpanIds will look like following after execution of this method:

    customElementSpanIds = [1, 2]
*/
export function divideHtmlStringIntoSegmentsBySpan (html: string) {
    let instructionStringsPartionedBySpan = [];
    let customElementSpanIds = [];
    let tempString: string = '';
    let spanStack: number[] = [];
    let isCustomElement : boolean = false;

    for (let idx = 0; idx < html.length; idx++) {
        if (html[idx] == '<' && (idx+1) < html.length) {
            if (html[idx+1] == '/') {
                if ((idx+2) < html.length && checkForSpanTag(html,idx+2)) {
                    spanStack.pop();
                    idx = idx+6; //If it is </span>, we are skipping through this tag so that it is not inserted into tempString when the stack is empty after pop.
                    continue;
                }
            } else if (checkForSpanTag(html,idx+1)) {
                if(hasClassInTag(html, idx, "customElement")){
                    isCustomElement = true;
                }
                spanStack.push(idx);
            }
        }

        if (spanStack.length === 0) {
            tempString += html[idx];
            isCustomElement = false;
        } else {
            if(isCustomElement) {
                if (spanStack.length === 1 && html[idx] == 'i' && checkForIdOfTag(html,idx)) {
                    customElementSpanIds.push(getIdFromHtmlTag(html, idx+4));
                }

                if (!isNullOrEmpty(tempString)) {
                    instructionStringsPartionedBySpan.push(tempString);
                    tempString = '';
                }
            }else {
                tempString += html[idx];
            }
        }
    }

    if (!isNullOrEmpty(tempString)) {
        instructionStringsPartionedBySpan.push(tempString);
    }

    return {instructionStringsPartionedBySpan, customElementSpanIds};
}

function checkForSpanTag (html: string, index: number): boolean {
    if ((index+3) < html.length) {
        let targetString: string = "span";
        let sourceString: string = html.substring(index, index+4);

        if (sourceString === targetString) {
            return true;
        }
    }

    return false;
}

function checkForIdOfTag (html: string, index: number): boolean {
    if ((index+2) < html.length) {
        let targetString: string = "id=";
        let sourceString: string = html.substring(index, index+3);

        if (sourceString === targetString) {
            return true;
        }
    }

    return false;
}

function getIdFromHtmlTag(html: string, index: number): number {
    let id: number = 0;
    while (html[index] != '"') {
        id = (id*10) + parseInt(html[index], 10);
        index++;
    }

    return id;
}

function hasClassInTag(html: string, startIdx: number, className: string): boolean {
    const endIndex = html.indexOf('>', startIdx);
    if (endIndex === -1) {
        return false;
    }
    const tagContent = html.substring(startIdx, endIndex + 1);
    const classAttrRegex = /\bclass\s*=\s*["']([^"']*)["']/;
    const match = tagContent.match(classAttrRegex);
    if (match && match[1]) {
        const classes = match[1].split(/\s+/);
        return classes.includes(className);
    }
    return false;
}

function createNewLineAndMoveCursor() {
    // Create a new <br> element
    let br = document.createElement('br');

    // Get the current selection
    let selection = window.getSelection();
    let range = selection.getRangeAt(0);

    // Insert the <br> element at the caret position
    range.insertNode(br);

    // Move the caret after the <br> element
    range.setStartAfter(br);
    range.setEndAfter(br);
    selection.removeAllRanges();
    selection.addRange(range);
}

