package com.tiptech.cleandbtool.views.uielements.dataconvtool;

import com.tiptech.cleandbtool.utils.Utils;
import javafx.geometry.Pos;
import javafx.scene.control.Button;
import javafx.scene.control.Label;
import javafx.scene.control.ListView;
import javafx.scene.control.TextArea;
import javafx.scene.input.DragEvent;
import javafx.scene.input.Dragboard;
import javafx.scene.input.TransferMode;
import javafx.scene.layout.AnchorPane;
import javafx.scene.layout.HBox;
import javafx.scene.layout.Pane;
import javafx.stage.FileChooser;
import javafx.stage.Stage;

import java.io.File;
import java.util.ArrayList;
import java.util.List;

import static java.util.Objects.isNull;

public class UploadCVSAndDbDetailedLogPane extends Pane {
    BUComboBox buComboBox;
    ListView<HBox> uploadedCSVFilesListView;
    TextArea dbConversionDetailedLog;
    double scaleValue;

    public UploadCVSAndDbDetailedLogPane(double scaleValue) {
        this.scaleValue = scaleValue;
        this.setStyle("-fx-border-color: #D3D3D3");
        this.setPrefSize(800.0*scaleValue, 430.0*scaleValue);
        AnchorPane.setTopAnchor(this, 60.0*scaleValue);
        AnchorPane.setLeftAnchor(this, 50.0*scaleValue);
        AnchorPane.setRightAnchor(this, 50.0*scaleValue);

        Label cvsUploadLabel = new Label("Updated CSV Conversion Files: ");
        cvsUploadLabel.setStyle("-fx-font-weight: bold;");
        cvsUploadLabel.setLayoutX(10.0*scaleValue);
        cvsUploadLabel.setLayoutY(2.0*scaleValue);

        BUComboBoxLabel buComboBoxLabel = new BUComboBoxLabel(scaleValue);
        buComboBox = new BUComboBox(scaleValue);

        uploadedCSVFilesListView = new ListView<>();
        uploadedCSVFilesListView.setPlaceholder(new Label("Drag and Drop files here"));
        uploadedCSVFilesListView.setPrefSize(200.0*scaleValue, 330.0*scaleValue);
        uploadedCSVFilesListView.setLayoutX(10.0*scaleValue);
        uploadedCSVFilesListView.setLayoutY(35.0*scaleValue);
        initializeListViewWithPreviousCSVFiles();

        uploadedCSVFilesListView.setOnDragOver(event -> {
            if (event.getDragboard().hasFiles()) {
                event.acceptTransferModes(TransferMode.MOVE);
            }
        });
        uploadedCSVFilesListView.setOnDragDropped(event -> droppedCSVFiles(event));

        dbConversionDetailedLog = new TextArea();
        dbConversionDetailedLog.setPrefSize(570.0*scaleValue, 330.0*scaleValue);
        dbConversionDetailedLog.setLayoutX(220.0*scaleValue);
        dbConversionDetailedLog.setLayoutY(35.0*scaleValue);
        dbConversionDetailedLog.setEditable(false);

        UploadCVSButton uploadCVSButton = new UploadCVSButton(scaleValue);
        uploadCVSButton.setOnAction(event -> chooseCSVFilesFromDirectory());

        this.getChildren().addAll(cvsUploadLabel, uploadedCSVFilesListView, uploadCVSButton, buComboBoxLabel, buComboBox, dbConversionDetailedLog);
    }

    public void chooseCSVFilesFromDirectory() {
        Stage stage = (Stage) this.getScene().getWindow();
//        FileChooser.ExtensionFilter extFilter = new FileChooser.ExtensionFilter("CSV file", "*.csv");
        FileChooser fc = new FileChooser();
//        fc.getExtensionFilters().add(extFilter);
        List<File> selectedFiles = fc.showOpenMultipleDialog(stage);
        if (!isNull(selectedFiles)) {
            List<String> selectedFilesNameForListView = new ArrayList<>();
            for (File file : selectedFiles) {
                boolean success = Utils.saveDirectoryOfCSVFilesForDataConvTab(file.getName(), file.getAbsolutePath());
                if (success) {
                    selectedFilesNameForListView.add(file.getName());
                }
            }
            populateListViewOfUploadedCSVFiles(selectedFilesNameForListView);
        }
    }

    private void droppedCSVFiles(DragEvent event) {
        final Dragboard db = event.getDragboard();
        if (db.hasFiles()) {
            List<File> selectedFiles = db.getFiles();
            if (!isNull(selectedFiles)) {
                List<String> selectedFilesNameForListView = new ArrayList<>();
                for (File file : selectedFiles) {
                    boolean success = Utils.saveDirectoryOfCSVFilesForDataConvTab(file.getName(), file.getAbsolutePath());
                    if (success) {
                        selectedFilesNameForListView.add(file.getName());
                    }
                }
                populateListViewOfUploadedCSVFiles(selectedFilesNameForListView);
            }
        }
    }

    public void populateListViewOfUploadedCSVFiles (List<String> selectedFilesName) {
        if (!isNull(selectedFilesName)) {
            int hBoxId = getInitHboxId();
            for (String fileName : selectedFilesName) {
                HBox hBox = new HBox();
                hBox.setId(Integer.toString(hBoxId));
                hBox.setSpacing(10.0*scaleValue);
                hBox.setAlignment(Pos.CENTER_LEFT);
                Label removeBtn = new Label();
                removeBtn.setPrefSize(30.0*scaleValue, 10.0*scaleValue);
                removeBtn.setMinHeight(USE_PREF_SIZE);
                removeBtn.setStyle("-fx-background-color: RED");
                removeBtn.setOnMouseClicked(event -> deleteCSVFile(hBox));
                Label locationTextField = new Label(fileName);
                hBox.getChildren().addAll(removeBtn, locationTextField);
                uploadedCSVFilesListView.getItems().add(0, hBox);
                hBoxId++;
            }
        }
    }

    private void deleteCSVFile(HBox hBox) {
        String hBoxId = hBox.getId();
        HBox clickedHBox = uploadedCSVFilesListView.getItems().stream().filter(box -> hBoxId.equals(box.getId())).
                findFirst().orElse(null);
        Label labelNodeOfHbox = (Label) clickedHBox.getChildren().get(1);
        String fileNameToBeRemoved = labelNodeOfHbox.getText();
        int selectedIndex = uploadedCSVFilesListView.getItems().indexOf(clickedHBox);
        int length = uploadedCSVFilesListView.getItems().size();
        if (selectedIndex > -1 && selectedIndex < length) {
            Utils.removeCSVFileFromTipDirectory(fileNameToBeRemoved);
            uploadedCSVFilesListView.getItems().remove(selectedIndex);
        }
    }

    public void initializeListViewWithPreviousCSVFiles() {
        List<String> csvFileDirectoryList = Utils.getDirectoryOfCSVFilesForDataConvTab();
        if (csvFileDirectoryList != null && !csvFileDirectoryList.isEmpty()) {
            List<String> csvFileNames = new ArrayList<>();
            for (String fullFileName : csvFileDirectoryList) {
                String[] splitedParts = fullFileName.split("=");
                csvFileNames.add(splitedParts[0]);
            }
            populateListViewOfUploadedCSVFiles(csvFileNames);
        }
    }

    private int getInitHboxId() {
        int hBoxId = 101;
        if (!uploadedCSVFilesListView.getItems().isEmpty()) {
            //Taking the first item's Id because we are adding the least item at the first position of list.
            hBoxId = Integer.parseInt(uploadedCSVFilesListView.getItems().get(0).getId()) + 1;
        }
        return hBoxId;
    }

    public BUComboBox getBuComboBox() {
        return buComboBox;
    }

    public ListView<HBox> getUploadedCSVFilesListView() {
        return uploadedCSVFilesListView;
    }

    public TextArea getDbConversionDetailedLog() {
        return dbConversionDetailedLog;
    }
}
