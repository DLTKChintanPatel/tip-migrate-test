package pages;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;

public class SerializedTestInspection extends ApplicationKeywords{

    //[Start]: Button names
    public static final String okButtonName = "Ok";
    public static final String clearButtonName = "Clear";
    public static final String reactivateButtonName = "Reactivate";
    public static final String queryButtonName = "Query";
    public static final String NewButtonTitle = "New";
    public static final String saveButtonTitle = "Save";
    public static final String deleteButtonTitle = "Delete";
    public static final String yesButtonName = "Yes";
    //[End]: Button names

    //[Start]: Label Names
    public static final String operationCodeInputLabel = "Operation Code";
    public static final String stepOrderInputLabel = "Step Order";
    public static final String subStepOrderInputLabel = "Sub Step Order";
    public static final String displayOrderInputLabel = "Display Order";
    //[End]: Label Names

    //[Start]: Tab Names
    public static final String listTabName = "List";
    public static final String queryTabName = "Query";
    public static final String specificInstructionsTabName = "Specific Instructions";
    //[End]: Tab Names

    //[End]: Column Names
    public static final String stepOrderColumnName = "Step Order";
    public static final String subStepOrderColumnName = "Sub Step Order";
    public static final String displayOrderColumnName = "Display Order";
    //[End]: Column Names

    //[Start]: Div IDs
    public static final String reportingDivID = "reporting";
    public static final String pageContentDivId = "pageContent";
    public static final String specificInstructionListGridDivId = "specificInstructionListGridContainer";
    public static final String operationListGridContainerGridDivId = "operationListGridContainer";
    public static final String findOperationQueryDivID = "findOperationQuery";
    public static final String findOperationQueryResultDivID = "findOperationQueryResult";
    public static final String specificinstructionLiID = "specificinstruction";
    public static final String specificInstructionSplitterDivID = "specificInstructionSplitter";
    //[End]: Div IDs

    //[Start]: Checkbox name
    public static final String activeCheckboxName = "Active";
    //[End]: Checkbox name


    //Start: Confirmation messages
    public static final String deleteRecordConfirmationMessage = "Delete Record?";
    public static final String areYouSureDeleteConfirmationMessage = "Are you sure you wish to delete the selected record?";
    //End: Confirmation messages

    BaseClass obj;
    public SerializedTestInspection(BaseClass obj){
        super(obj);
    }

}
