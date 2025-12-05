import dxDataGrid from "devextreme/ui/data_grid";
import { BasicDropdownElement, TipTriStateCheckbox, TraceableElements } from "../types/tipBasicTypes";
import {isNullOrEmpty, isNullOrUndefined} from "./objectUtils";
import { AdditionalDmWhereUsedData } from "../components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { TipQaUiElement, TipQaUiElementId } from "../components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { dateToFrmtDate, dateToFrmtDateDetailed, dateToFrmtDateDetailedWithoutAmPm } from "./dateUtils";
import { SupplierRestrictOptions } from "../components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component";

export function getVariMessage(vari: any, keyFori18nTranslation: string): string {
    /** Trim the key first and then
     * if it exists in property file return value  else return key
     **/
    let translatedi18nPropertyValue = "";
    if (keyFori18nTranslation) {
        translatedi18nPropertyValue = keyFori18nTranslation.trim();
        if (vari[0][translatedi18nPropertyValue]) {
            translatedi18nPropertyValue = vari[0][translatedi18nPropertyValue];
        }
    }
    return translatedi18nPropertyValue;
}

export function getRestrictSupplierParamInfoObj(supplier: string, siteCode: string, supplierRestricted: boolean,
    includeInternalContact: boolean, forceCloseWhenNoData: boolean): SupplierRestrictOptions {
    let supplierParamObj: SupplierRestrictOptions = {};
    if (!supplierRestricted) {
        return supplierParamObj;
    }
    supplierParamObj.supplier = supplier;
    supplierParamObj.siteCode = siteCode;
    supplierParamObj.includeInternalContact = includeInternalContact;
    supplierParamObj.forceCloseOperationWhenNoData = forceCloseWhenNoData;
    return supplierParamObj;
}

// FOR SFE
export function buildfailedOpCode(currRec) {
    let rec = {
        "stepOrder":         currRec.stepOrder,
        "stepOrderDesc":     currRec.stepOrderDesc,
        "operationCode":     currRec.operationCode,
        "operationCodeDesc": currRec.operationCodeDesc,
        "stepOrderSub":      currRec.stepOrderSub,
        "serialList":        []
    };
    return rec;
}

export function tfToBoolean(value: string|boolean): boolean {
    return typeof value == "boolean" ? value : value === "T";
}

export function booleanToTf(value: string|boolean): string {
    return typeof value == "boolean" ? (value ? "T" : "F" ): value;
}

// Sort objects by letter, such that A-Z come before AA-ZZ
export function sortByLetter (objects: any[], func: Function) {
    let compareLetterLines = (a: any, b: any) => {
        let letterA = letterOfLetterLine(func(a));
        let letterB = letterOfLetterLine(func(b));
        if (letterA < letterB) {
            return -1;
        } else if (letterA > letterB) {
            return 1;
        } else {
            let lineA = lineOfLetterLine(func(a));
            let lineB = lineOfLetterLine(func(b));
            if (lineA && lineB) {
                if (parseInt(lineA, 10) < parseInt(lineB, 10)) {
                    return -1;
                } else {
                    return 1;
                }
            } else {
                return 0;
            }
        }
    };
    let shortLetters = [];
    let longLetters = [];
    if (objects) {
        objects.forEach(item => {
            if (func(item) && letterOfLetterLine(func(item)).length > 1) {
                longLetters.push(item);
            } else {
                shortLetters.push(item);
            }
        });
    }
    shortLetters.sort(compareLetterLines);
    longLetters.sort(compareLetterLines);
    return shortLetters.concat(longLetters);
}

// Get the letter of a letter/line
function letterOfLetterLine (letterLine: string) {
    let letter = '';
    for (let i = 0; i < letterLine.length; i++) {
        if (letterLine[i] >= 'A' && letterLine[i] <= 'Z') {
            letter = letter + letterLine[i];
        }
    }
    return letter;
}

// Get the line of a letter/line
function lineOfLetterLine (letterLine: string) {
    return letterLine.substring(letterOfLetterLine(letterLine).length, letterLine.length);
}

export function getListDelimiters() {
    return ",";
}

export function getStringValueForTriStateCheckbox(value: TipTriStateCheckbox): string {
    let checkboxValue: string;
    if(value == true) {
        checkboxValue = "T";
    } else if (value == false) {
        checkboxValue = "F";
    } else {
        checkboxValue = null;
    }
    return checkboxValue;
}

export function getAllowTypeList(lang: Map<string, string>): BasicDropdownElement[] {

    return  [ {
        "id":   '',
        "name": ''
    }, {
        "id":   'N',
        "name": lang["NMP_NO_MESSAGE"]
    }, {
        "id":   'M',
        "name": lang['NMP_MESSAGE']
    }, {
        "id":   'P',
        "name": lang["NMP_PREVENT"]
    } ];
}

export function sortSerialNum(snOpList) {
    snOpList.sort((a, b) => {
        if (a.serialNum < b.serialNum) {
            return -1;
        }
        if (a.serialNum > b.serialNum) {
            return 1;
        }
    });
    return snOpList;
}

export function getToFixedOrIntegerValue(value: number, place: number): number {
    if (!isNullOrEmpty(value) && value.toString().includes('.')) {
        return parseFloat(value.toFixed(place));
    } else {
        return value;
    }
}

export function getCircularReplacer() {
    const seen = new WeakSet();
    return (key, value) => {
      if (typeof value === "object" && value !== null) {
        if (seen.has(value)) {
          return;
        }
        seen.add(value);
      }
      return value;
    };
};

export function storeState(dataGrid: dxDataGrid, setter: (state: any) => void) {
    const state = dataGrid.state();
    delete state.selectedRowKeys;
    setter(dataGrid.state());
}

export function getAdditionalDmWhereUsedData(paramTypeCode: string, partAssetNum: string, critTaskSerial: string | number,
    attachBarName: string, seqSuppNum: string | number) : AdditionalDmWhereUsedData {
    let additionalDmWhereUsedData : AdditionalDmWhereUsedData = {
        paramTypeCode: paramTypeCode,
        partAssetNum: partAssetNum,
        critTaskSerial: critTaskSerial?.toString(),
        attachBarName: attachBarName,
        seqSuppNum: seqSuppNum ? seqSuppNum.toString() : null
    };
    return additionalDmWhereUsedData;
}

export function isTraceableElement(element: string): boolean {
    if (element == TraceableElements.SERIAL_NUMBER || element == TraceableElements.HEAT_CODE || element == TraceableElements.TRACE_CODE
        || element == TraceableElements.LOT_CODE || element == TraceableElements.DATE_CODE) {
        return true;
    }

    return false;
}

export function convertDateBeforeSavingToDb(params, elementList: TipQaUiElement[], excludeDateConversionElementId?: TipQaUiElementId[]) {
    elementList.forEach(element => {
        if (!excludeDateConversionElementId?.includes(element.id)) {
            if (element.elementType === "tippopupdatetime") {
                params[element.bindValue] = dateToFrmtDateDetailedWithoutAmPm(params[element.bindValue]);
            } else if (element.elementType.startsWith("tipdate") || element.elementType.startsWith("tippopupdate")) {
                params[element.bindValue] = dateToFrmtDate(params[element.bindValue]);
            }
        }
    });
    return params;
}

export function convertGridDateBeforeSavingToDb(gridData: any[], getGridColumns: (lang: Map<string, string>) => any[]): any[] {
    if (!gridData || !Array.isArray(gridData) || !getGridColumns) {
        return gridData;
    }

    // Get grid columns to identify date and datetime fields
    const columns = getGridColumns(new Map()); // Pass empty language map since we only need column metadata
    const dateColumns = columns.filter(col => col.dataType === 'date' || col.dataType === 'datetime');

    if (dateColumns.length === 0) {
        return gridData;
    }

    // Convert date fields in each row
    return gridData.map(row => {
        const convertedRow = { ...row };
        dateColumns.forEach(dateColumn => {
            if (convertedRow[dateColumn.dataField]) {
                convertedRow[dateColumn.dataField] = dateColumn.dataType === 'datetime' ? dateToFrmtDateDetailedWithoutAmPm(convertedRow[dateColumn.dataField]) : dateToFrmtDate(convertedRow[dateColumn.dataField]);
            }
        });
        return convertedRow;
    });
}

export function viewMoreViewLessFeature (container: any, options: any, columnName: string, maxLength: number) {
    // Function to update the content in the grid based on the state
    const updateContent = () => {
        let content = options.data[columnName];
        if (isNullOrUndefined(content)) {
            content = '';
        }
        const rowData = options.data;
        container.innerHTML = '';
        const isExpanded = rowData.isExpanded;
        const displayText = isExpanded ? content : content.slice(0, maxLength);
        const textElement = document.createElement('span');
        textElement.style.whiteSpace = 'pre-wrap';
        textElement.textContent = displayText;
        container.append(textElement);

        if (content.length > maxLength) {
            const toggleLink = document.createElement('a');
            toggleLink.style.marginLeft = '5px';
            toggleLink.style.setProperty("color", "#000000", "important");
            toggleLink.style.textDecoration = 'underline';
            toggleLink.innerText = isExpanded ? 'View Less' : 'View More';
            toggleLink.href = '#';
            toggleLink.addEventListener('click', (e) => {
                e.preventDefault();
                rowData.isExpanded = !rowData.isExpanded;
                updateContent();
            });
            container.append(toggleLink);
        }
    };

    updateContent();
}

export function prepareSingularMessage(notFoundFieldLabels: string[], vari: any): string {
    let warningMessage = '';
    if (notFoundFieldLabels.length > 1) {
        let fieldList = '';
        notFoundFieldLabels.forEach(fieldLabel => {
            fieldList += "\t\t" + fieldLabel + '\n';
        });
        fieldList += '\n';
        let multiFieldMessage = getVariMessage(vari, "DO_YOU_WISH_TO_CONTINUE_VALUE_IS_NOT_ON_FILE_FOR_MULTIPLE_FIELD");
        warningMessage = multiFieldMessage.replace("%1%", fieldList);
    } else {
        let singleFieldMessage = getVariMessage(vari, "DO_YOU_WISH_TO_CONTINUE_VALUE_IS_NOT_ON_FILE_FOR_SINGLE_FIELD");
        warningMessage = singleFieldMessage.replace("%1%", notFoundFieldLabels[0]);
    }
    return warningMessage;
}

