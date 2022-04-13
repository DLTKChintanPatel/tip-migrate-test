package com.tiptech.cleandbtool.views.uielements.dataconvtool;

import com.tiptech.cleandbtool.views.uielements.DirectoryTextBox;
import javafx.collections.ObservableList;
import javafx.event.ActionEvent;
import javafx.scene.control.Button;
import javafx.scene.control.Label;
import javafx.scene.control.ListCell;
import javafx.scene.control.ListView;
import javafx.scene.control.ScrollPane;
import javafx.scene.control.TextArea;
import javafx.scene.control.TextField;
import javafx.scene.input.DragEvent;
import javafx.scene.input.Dragboard;
import javafx.scene.input.TransferMode;
import javafx.scene.layout.AnchorPane;
import javafx.scene.layout.HBox;
import javafx.scene.layout.Pane;
import javafx.scene.layout.VBox;
import javafx.stage.FileChooser;
import javafx.stage.Stage;

import java.io.File;
import java.util.ArrayList;
import java.util.List;

import static java.util.Objects.isNull;

public class UploadCVSAndDbDetailedLogPane extends Pane {
    public UploadCVSAndDbDetailedLogPane(double scaleValue) {
        this.setStyle("-fx-border-color: #D3D3D3");
        this.setPrefSize(800.0*scaleValue, 430.0*scaleValue);
        AnchorPane.setTopAnchor(this, 60.0*scaleValue);
        AnchorPane.setLeftAnchor(this, 50.0*scaleValue);
        AnchorPane.setRightAnchor(this, 50.0*scaleValue);
//        AnchorPane.setBottomAnchor(this, 310.0*scaleValue);

        Label cvsUploadLabel = new Label("Updated CSV Conversion Files: ");
        cvsUploadLabel.setStyle("-fx-font-weight: bold;");
        cvsUploadLabel.setLayoutX(10.0*scaleValue);
        cvsUploadLabel.setLayoutY(2.0*scaleValue);

        BUComboBoxLabel buComboBoxLabel = new BUComboBoxLabel(scaleValue);
        BUComboBox buComboBox = new BUComboBox(scaleValue);

//        TextArea uploadedCVSFilesTexts = new TextArea();
//        uploadedCVSFilesTexts.setPrefSize(200.0*scaleValue, 330.0*scaleValue);
//        uploadedCVSFilesTexts.setLayoutX(10.0*scaleValue);
//        uploadedCVSFilesTexts.setLayoutY(35.0*scaleValue);
//        uploadedCVSFilesTexts.setText("Drag a file");
//        uploadedCVSFilesTexts.setEditable(false);
//        uploadedCVSFilesTexts.setWrapText(true);

        ListView<HBox> listView = new ListView<>();
        listView.setPlaceholder(new Label("Drag and Drop files here"));
        listView.setPrefSize(200.0*scaleValue, 330.0*scaleValue);
        listView.setLayoutX(10.0*scaleValue);
        listView.setLayoutY(35.0*scaleValue);

//        int btnId = 101;
//        for (int i = 0; i < 20; i++) {
//            HBox hBox = new HBox();
//            hBox.setId(Integer.toString(btnId++));
//            hBox.setSpacing(5.0*scaleValue);
//            Button removeBtn = new Button();
//            removeBtn.setStyle("-fx-background-color: RED");
//            removeBtn.setOnAction(event -> deleteThisRow(hBox, listView));
//            Label locationTextField = new Label( Integer.toString(i)+ " F:\\Bkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkackupjkjkjkjkjkjkjk.sql");
//            hBox.getChildren().add(removeBtn);
//            hBox.getChildren().add(locationTextField);
//            listView.getItems().add(0, hBox);
//        }

        listView.setOnDragOver(event -> {
            if (event.getDragboard().hasFiles()) {
                event.acceptTransferModes(TransferMode.MOVE);
            }
        });
        listView.setOnDragDropped(event -> droppedFiles(event, listView));

        TextArea dbConversionDetailedLog = new TextArea();
        dbConversionDetailedLog.setPrefSize(570.0*scaleValue, 330.0*scaleValue);
        dbConversionDetailedLog.setLayoutX(220.0*scaleValue);
        dbConversionDetailedLog.setLayoutY(35.0*scaleValue);
        dbConversionDetailedLog.setEditable(false);

        UploadCVSButton uploadCVSButton = new UploadCVSButton(scaleValue);
        uploadCVSButton.setOnAction(event -> chooseFilesFromDirectory(listView));

//        this.getChildren().addAll(addAllcvsUploadLabel, uploadedCVSFilesTexts, uploadCVSButton, buComboBoxLabel, buComboBox, dbConversionDetailedLog);
        this.getChildren().addAll(cvsUploadLabel, listView, uploadCVSButton, buComboBoxLabel, buComboBox, dbConversionDetailedLog);
    }

    private void deleteThisRow(HBox hBox, ListView<HBox> listView) {
        String btnId = hBox.getId();
//        HBox clickedHBox = listView.getItems().stream().filter(box -> btnId.equals(box.getChildren().get(0).getId())).
//                findFirst().orElse(null);
        HBox clickedHBox = listView.getItems().stream().filter(box -> btnId.equals(box.getId())).
                findFirst().orElse(null);
        int selectedIndex = listView.getItems().indexOf(clickedHBox);
        int length = listView.getItems().size();
        if (selectedIndex > -1 && selectedIndex < length) {
            listView.getItems().remove(selectedIndex);
        }
    }

    private void droppedFiles(DragEvent event, ListView<HBox> listView) {
        final Dragboard db = event.getDragboard();
        if (db.hasFiles()) {
            List<File> selectedFiles = db.getFiles();
            populateListView(selectedFiles, listView);
        }
    }

    public void populateListView (List<File> selectedFiles, ListView<HBox> listView) {
        if (!isNull(selectedFiles)) {
            int btnId = 101;
            for (File file : selectedFiles) {
                HBox hBox = new HBox();
                hBox.setId(Integer.toString(btnId++));
                hBox.setSpacing(5.0);
                Button removeBtn = new Button();
                removeBtn.setStyle("-fx-background-color: RED");
                removeBtn.setOnAction(event1 -> deleteThisRow(hBox, listView));
                Label locationTextField = new Label( Integer.toString(btnId) + file.getName());
                hBox.getChildren().add(removeBtn);
                hBox.getChildren().add(locationTextField);
                listView.getItems().add(0, hBox);
            }
        }
    }

    public void chooseFilesFromDirectory(ListView<HBox> listView) {
        Stage stage = (Stage) this.getScene().getWindow();
//        FileChooser.ExtensionFilter extFilter = new FileChooser.ExtensionFilter("INI file", "*.ini");
        FileChooser fc = new FileChooser();
//        fc.getExtensionFilters().add(extFilter);
        List<File> selectedFiles = fc.showOpenMultipleDialog(stage);
        if (!isNull(selectedFiles)) {
            populateListView(selectedFiles, listView);
        }
    }
}
