package com.tiptech.cleandbtool.views.uielements.dataconvtool;

import com.tiptech.cleandbtool.entities.Settings;
import com.tiptech.cleandbtool.entities.enums.Enums;
import com.tiptech.cleandbtool.utils.Utils;
import javafx.geometry.Pos;
import javafx.scene.control.Alert;
import javafx.scene.control.ButtonType;
import javafx.scene.control.Label;
import javafx.scene.control.ListView;
import javafx.scene.input.DragEvent;
import javafx.scene.input.Dragboard;
import javafx.scene.input.TransferMode;
import javafx.scene.layout.AnchorPane;
import javafx.scene.layout.HBox;
import javafx.scene.layout.Pane;
import javafx.scene.layout.Region;
import javafx.stage.FileChooser;
import javafx.stage.Modality;
import javafx.stage.Stage;

import java.io.File;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Optional;
import java.util.Set;
import java.util.stream.Collectors;

import static java.util.Objects.isNull;

public class UploadCSVAndDbDetailedLogPane extends Pane {
    BUComboBox buComboBox;
    ListView<HBox> uploadedCSVFilesListView;
    DataConversionChatWindowLog dataConversionChatWindowLog;
    UploadCSVButton uploadCSVButton;
    double scaleValue;
    Set<String> uploadedCSVFilesNameSet = new HashSet<>();

    public UploadCSVAndDbDetailedLogPane(double scaleValue) {
        this.scaleValue = scaleValue;
        this.setStyle(Enums.BORDER_COLOR.GRAY_BORDER_COLOR.getValue());
        this.setPrefSize(800.0*scaleValue, 430.0*scaleValue);
        AnchorPane.setTopAnchor(this, 60.0*scaleValue);
        AnchorPane.setLeftAnchor(this, 50.0*scaleValue);
        AnchorPane.setRightAnchor(this, 50.0*scaleValue);

        Label csvUploadLabel = new Label("Updated CSV Conversion Files: ");
        csvUploadLabel.setStyle("-fx-font-weight: bold;");
        csvUploadLabel.setLayoutX(10.0*scaleValue);
        csvUploadLabel.setLayoutY(2.0*scaleValue);

        BUComboBoxLabel buComboBoxLabel = new BUComboBoxLabel(scaleValue);
        buComboBox = new BUComboBox(scaleValue);

        uploadedCSVFilesListView = new ListView<>();
        uploadedCSVFilesListView.setPlaceholder(new Label("Drag and Drop files here"));
        uploadedCSVFilesListView.setPrefSize(200.0*scaleValue, 330.0*scaleValue);
        uploadedCSVFilesListView.setLayoutX(10.0*scaleValue);
        uploadedCSVFilesListView.setLayoutY(35.0*scaleValue);

        uploadedCSVFilesListView.setOnDragOver(event -> {
            if (event.getDragboard().hasFiles() && validateFiles(event)) {
                event.acceptTransferModes(TransferMode.MOVE);
            }
        });
        uploadedCSVFilesListView.setOnDragDropped(this::droppedCSVFiles);
        uploadCSVButton = new UploadCSVButton(scaleValue);
        uploadCSVButton.setOnAction(event -> chooseCSVFilesFromDirectory());

        dataConversionChatWindowLog = DataConversionChatWindowLog.getInstance();
        this.getChildren().addAll(csvUploadLabel, uploadedCSVFilesListView, uploadCSVButton, buComboBoxLabel, buComboBox, dataConversionChatWindowLog);
    }

    public void chooseCSVFilesFromDirectory() {
        Stage stage = (Stage) this.getScene().getWindow();
        FileChooser.ExtensionFilter extFilter = new FileChooser.ExtensionFilter("CSV file", "*.csv");
        FileChooser fc = new FileChooser();
        fc.getExtensionFilters().add(extFilter);
        List<File> selectedFiles = fc.showOpenMultipleDialog(stage);
        if (!isNull(selectedFiles)) {
            csvFilesUpload(selectedFiles);
        }
    }

    private void droppedCSVFiles(DragEvent event) {
        final Dragboard db = event.getDragboard();
        if (db.hasFiles()) {
            List<File> selectedFiles = db.getFiles();
            if (!isNull(selectedFiles)) {
                csvFilesUpload(selectedFiles);
            }
        }
    }

    public void csvFilesUpload(List<File> selectedFiles) {
        List<String> selectedFilesNameForListView = new ArrayList<>();
        for (File file : selectedFiles) {
            boolean isDuplicate = isDuplicateCSVFile(file.getName());
            if (isDuplicate) {
                dataConversionChatWindowLog.addLogInBothDataConvChatAndDetailWindow("Upload Failed: " + file.getName() + " is already uploaded");
                continue;
            }
            saveDirectoryOfCSVFile(file.getName(), file.getAbsolutePath());
            selectedFilesNameForListView.add(file.getName());
            dataConversionChatWindowLog.addLogInBothDataConvChatAndDetailWindow("Uploaded Successful: " + file.getName());
        }
        populateListViewOfUploadedCSVFiles(selectedFilesNameForListView);
    }

    public void populateListViewOfUploadedCSVFiles(List<String> selectedFilesName) {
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
                removeBtn.setOnMouseClicked(event -> confirmDeletingCSVFile(hBox));
                Label locationTextField = new Label(fileName);
                hBox.getChildren().addAll(removeBtn, locationTextField);
                uploadedCSVFilesListView.getItems().add(0, hBox);
                hBoxId++;
            }
        }
    }

    private void confirmDeletingCSVFile(HBox hBox) {
        Stage stage = (Stage) uploadedCSVFilesListView.getScene().getWindow();
        Alert alert = new Alert(Alert.AlertType.CONFIRMATION);
        alert.getDialogPane().setMinHeight(Region.USE_PREF_SIZE);
        alert.setHeaderText(null);
        alert.setGraphic(null);
        alert.setContentText("Are you sure you wish to delete this CSV file?");
        alert.getButtonTypes().setAll(ButtonType.YES, ButtonType.NO);
        alert.initModality(Modality.APPLICATION_MODAL);
        alert.initOwner(stage);
        Optional<ButtonType> result = alert.showAndWait();
        result.ifPresent(res -> {
            if (res.equals(ButtonType.YES)) {
                deleteCSVFile(hBox);
            }
        });
    }

    private void deleteCSVFile(HBox hBox) {
        String hBoxId = hBox.getId();
        HBox clickedHBox = uploadedCSVFilesListView.getItems().stream().filter(box -> hBoxId.equals(box.getId())).
                findFirst().orElse(null);
        String fileNameToBeRemoved = null;
        int selectedIndex = -1;
        if (clickedHBox != null) {
            Label labelNodeOfHBox = (Label) clickedHBox.getChildren().get(1);
            fileNameToBeRemoved = labelNodeOfHBox.getText();
        }
        selectedIndex = uploadedCSVFilesListView.getItems().indexOf(clickedHBox);
        int length = uploadedCSVFilesListView.getItems().size();
        if (selectedIndex > -1 && selectedIndex < length) {
            removeUploadedCSVFile(fileNameToBeRemoved);
            dataConversionChatWindowLog.addLogInBothDataConvChatAndDetailWindow("Removed CSV file: " + fileNameToBeRemoved);
            uploadedCSVFilesListView.getItems().remove(selectedIndex);
            uploadedCSVFilesNameSet.remove(fileNameToBeRemoved);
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

    private boolean validateFiles(DragEvent event) {
        List<String> validExtensions = List.of("csv");
        return validExtensions.containsAll( event.getDragboard().getFiles().stream()
                .map(file -> Utils.getExtensionOfFile(file.getName()))
                .collect(Collectors.toList())
        );
    }

    public boolean isDuplicateCSVFile(String fileName) {
        boolean isDuplicate = true;
        if (!uploadedCSVFilesNameSet.contains(fileName)) {
            uploadedCSVFilesNameSet.add(fileName);
            isDuplicate = false;
        }
        return isDuplicate;
    }

    private void saveDirectoryOfCSVFile(String fileName, String directory) {
        String directoryWithFileNameAsKey = fileName + "=" + directory;
        Settings.directoryOfCSVFilesForDataConvTab.add(directoryWithFileNameAsKey);
    }

    private void removeUploadedCSVFile(String fileToRemove) {
        Settings.directoryOfCSVFilesForDataConvTab = Settings.directoryOfCSVFilesForDataConvTab
                .stream().filter(filePath -> {
                    String[] splittedParts = filePath.split("=");
                    return !splittedParts[0].equals(fileToRemove);
                }).collect(Collectors.toList());
    }

    public BUComboBox getBuComboBox() {
        return buComboBox;
    }

    public ListView<HBox> getUploadedCSVFilesListView() {
        return uploadedCSVFilesListView;
    }

    public DataConversionChatWindowLog getDataConversionChatWindowLog() {
        return dataConversionChatWindowLog;
    }

    public UploadCSVButton getUploadCSVButton() {
        return uploadCSVButton;
    }
}
