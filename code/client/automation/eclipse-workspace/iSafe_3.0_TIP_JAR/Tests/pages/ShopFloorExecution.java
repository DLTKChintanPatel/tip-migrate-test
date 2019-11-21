package pages;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;

public class ShopFloorExecution extends ApplicationKeywords {

    BaseClass obj;

    //Start: Button names
    public static final String okButton = "Ok";
    public static final String clearButton = "Clear";
    public static final String deleteButton = "Delete";
    public static final String reactivateButton = "Reactivate";
    public static final String addNewButton = "New";
    public static final String saveButton = "Save";
    public static final String yesButton = "Yes";
    public static final String queryButton = "Query";
    //End: Button names

    //End: Field names
    public static final String operationCodeLabel = "Operation Code";
    public static final String descriptionLabel = "Description";
    public static final String prioritySequenceLabel = "Priority Sequence";
    public static final String priorityLabel = "Priority";
    public static final String partNumberLabel = "Part Number";
    public static final String stepOrderLabel = "Step Order";
    public static final String displayOrderLabel = "Display Order";
    //End: Field names

    //Start: Tab names
    public static final String queryTab = "Query";
    public static final String listTab = "List";
    public static final String operationCodeTab = "Operation Code";
    public static final String sfeWorkOrderPriorityTab = "SFE Work Order Priority";
    public static final String specificInstructionsTab = "Specific Instructions";
    //End: Tab names

    //Start: Grid column headers
    public static final String operationCodeColumn = "Operation Code";
    public static final String partNumberColumn = "Part Number";
    public static final String descriptionColumn = "Description";
    public static final String prioritySequenceColumn = "Priority Sequence";
    public static final String priorityColumn = "Priority";
    public static final String displayOrderColumn = "Display Order";
    public static final String stepOrderColumn = "Step Order";
    //End: Grid column headers

    //Start: Checkbox names
    public static final String activeCheckbox = "Active";
    //End: Checkbox names

    //Start: Confirmation messages
    public static final String areYouSuredeleteConfirmationMessage = "Are you sure you wish to delete the selected record?";
    public static final String deleteRecordConfirmationMessage = "Delete Record?";
    //End: Confirmation messages

    //Start: divIDs
    public static final String divIdPageContent = "pageContent";
    public static final String divIdOperationCodeListGridContainer = "operationCodeListGridContainer";
    public static final String divIdsfeWorkOrderPriorityGridContainer = "sfeWorkOrderPriorityGridContainer";
    public static final String divIdPrintViewContainer = "print-view-container";
    public static final String divIdfindOperationQuery = "findOperationQuery";
    public static final String divIdoperationListGridContainer = "operationListGridContainer";
    public static final String divIdfindPartNumberQuery = "findPartNumberQuery";
    public static final String divIdpartNumberListGridContainer = "partNumberListGridContainer";
    public static final String divIdspecificInstructionListGridContainer = "specificInstructionListGridContainer";
    public static final String divIdfindOperationQueryResult = "findOperationQueryResult";
    public static final String divIdfindPartNumberQueryResult = "findPartNumberQueryResult";
    public static final String divIdreporting = "reporting";
    //End: divIDs

    //Start: listIDs
    public static final String listIdOpeartionCode = "opeartionCode";
    public static final String listIdSpecificinstruction = "specificinstruction";
    //End: listIDs

    public ShopFloorExecution(BaseClass obj) {
        super(obj);
        this.obj = obj;
    }
}
