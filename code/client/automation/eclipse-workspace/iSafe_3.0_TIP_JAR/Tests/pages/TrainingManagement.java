package pages;

import com.fasterxml.jackson.databind.ser.Serializers;
import iSAFE.ApplicationKeywords;
import baseClass.BaseClass;

public class TrainingManagement extends ApplicationKeywords {

    BaseClass obj;

    //Start: Button names
    public static final String okButton = "Ok";
    public static final String clearButton = "Clear";
    public static final String deleteButton = "Delete";
    public static final String reactivateButton = "Reactivate";
    public static final String addNewButton = "New";
    public static final String saveButton = "Save";
    public static final String yesButton = "Yes";
    //End: Button names

    //End: Field names
    public static final String jobCodeLabel = "Job Code";
    public static final String descriptionLabel = "Description";
    public static final String businessUnitLabel = "Business Unit";
    public static final String personnelClassLabel = "Personnel Class";
    public static final String personnelTypeLabel = "Personnel Type";
    public static final String skillClassificationLabel = "Skill Classification";
    public static final String surveyFollowUpFrequencyLabel = "Survey Follow-up Frequency";
    public static final String trainingMethodLabel = "Training Method";
    public static final String trainingRoomSetupLabel = "Training Room Setup";
    public static final String trainingTypeLabel = "Training Type";
    //End: Field names

    //Start: Tab names
    public static final String queryTab = "Query";
    public static final String listTab = "List";
    public static final String jobCodeTab = "Job Code";
    public static final String personnelClassTab = "Personnel Class";
    public static final String personnelTypeTab = "Personnel Type";
    public static final String skillClassificationTab = "Skill Classification";
    public static final String surveyFollowUpFrequencyTab = "Survey Follow-up Frequency";
    public static final String trainingMethodTab = "Training Method";
    public static final String trainingRoomSetupTab = "Training Room Setup";
    public static final String trainingTypeTab = "Training Type";
    //End: Tab names

    //Start: Grid column headers
    public static final String jobCodeColumn = "Job Code";
    public static final String personnelClassColumn = "Personnel Class";
    public static final String personnelTypeColumn = "Personnel Type";
    public static final String descriptionColumn = "Description";
    public static final String businessUnitColumn = "Business Unit";
    public static final String skillClassificationColumn = "Skill Classification";
    public static final String surveyFollowUpFrequencyColumn = "Survey Follow-up Frequency";
    public static final String trainingMethodColumn = "Training Method";
    public static final String trainingRoomSetupColumn = "Training Room Setup";
    public static final String trainingTypeColumn = "Training Type";
    //End: Grid column headers

    //Start: Checkbox names
    public static final String activeCheckbox = "Active";
    //End: Checkbox names

    //Start: Confirmation messages
    public static final String deleteConfirmationMessage = "Are you sure you wish to delete the selected record?";
    //End: Confirmation messages

    //Start: divIDs
    public static final String divIdprintviewcontainer = "print-view-container";
    public static final String divIdtmPageContainer = "tmPageContainer";
    //End: divIDs

    public TrainingManagement(BaseClass obj) {
        super(obj);
        this.obj = obj;
    }
}
