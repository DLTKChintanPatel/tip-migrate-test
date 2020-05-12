package com.tiptech.sqlviewutilty.controllers;

import com.tiptech.sqlviewutilty.entities.Settings;
import com.tiptech.sqlviewutilty.entities.enums.Enums;
import com.tiptech.sqlviewutilty.services.FileCopyService;
import com.tiptech.sqlviewutilty.utils.FileCopyUtils;
import com.tiptech.sqlviewutilty.utils.Log;
import com.tiptech.sqlviewutilty.utils.StringUtils;
import com.tiptech.sqlviewutilty.utils.Utils;
import javafx.application.Platform;
import javafx.collections.FXCollections;
import javafx.concurrent.Task;
import javafx.geometry.Pos;
import javafx.scene.Scene;
import javafx.scene.control.Button;
import javafx.scene.control.ComboBox;
import javafx.scene.control.Label;
import javafx.scene.control.Menu;
import javafx.scene.control.MenuBar;
import javafx.scene.control.ProgressBar;
import javafx.scene.control.TextArea;
import javafx.scene.control.TextField;
import javafx.scene.control.*;
import javafx.scene.image.Image;
import javafx.scene.layout.AnchorPane;
import javafx.scene.text.Text;
import javafx.scene.text.TextAlignment;
import javafx.stage.DirectoryChooser;
import javafx.stage.Stage;
import com.tiptech.sqlviewutilty.entities.Settings;

import javax.rmi.CORBA.Util;
import javax.swing.*;
import java.awt.*;
import java.io.File;

public class MainWindowController {
    MenuBar mainMenuBar;
    MenuBar aboutMenuBar;
    Menu aboutMenu;
    AnchorPane mainAnchorPane;
    AnchorPane logAnchorPane;
    Label aboutMenuLabel;
    TextField sourceDirectoryPathField;
    TextField targetDirectoryPathField;
    Label databaseTypeLabel;
    Label interfaceTypeLabel;
    Label mrpVersionLabel;
    ComboBox databaseTypeComboBox;
    ComboBox interfaceTypeComboBox;
    ComboBox mrpVersionComboBox;
    Button exportSqlButton;
    Button sourceDirectoryChooser;
    Button targetDirectoryChooser;
    TextArea logTextArea;
    ProgressBar progressBar;
    Text barPercent;

    double scaleValue = 0.8;
    StringBuilder detailedLogScreenText;
    AboutWindowController aboutWindowController;
    FileCopyUtils fileCopyUtils;

    Task<Void> logTask;

    public void initUiElements(Stage primaryStage) {
        this.scaleValue = Settings.SCALE_VALUE;
        mainAnchorPane = new AnchorPane();
        mainAnchorPane.setMaxSize(Settings.WINDOW_HEIGHT * scaleValue, Settings.WINDOW_WIDTH * scaleValue);
        mainAnchorPane.setMinSize(Settings.WINDOW_HEIGHT * scaleValue, Settings.WINDOW_WIDTH * scaleValue);
        mainAnchorPane.setStyle("-fx-background-color: WHITE");

        mainMenuBar = new MenuBar();
        mainMenuBar.setPrefSize(720.0 * scaleValue, 31.0 * scaleValue);
        AnchorPane.setRightAnchor(mainMenuBar, 80.0 * scaleValue);

        aboutMenuBar = new MenuBar();
        aboutMenuBar.setPrefSize(80.0 * scaleValue, 30.0 * scaleValue);
        AnchorPane.setLeftAnchor(aboutMenuBar, 720.0 * scaleValue);

        aboutMenu = new Menu();
        aboutMenu.setMnemonicParsing(false);
        aboutMenuLabel = new Label("About");
        aboutMenu.setGraphic(aboutMenuLabel);
        aboutMenuLabel.setOnMouseClicked(mouseEvent -> aboutMenuClicked());
        aboutMenuBar.getMenus().add(aboutMenu);

        sourceDirectoryChooser = new Button();
        sourceDirectoryChooser.setAlignment(Pos.CENTER);
        sourceDirectoryChooser.setText("Source Directory");
        sourceDirectoryChooser.setTextAlignment(TextAlignment.CENTER);
        sourceDirectoryChooser.setPrefSize(150 * scaleValue, 35 * scaleValue);
        sourceDirectoryChooser.setStyle("-fx-background-color: #0288D1;-fx-text-fill: WHITE;-fx-font-weight: bold;");
        sourceDirectoryChooser.setOnAction(event -> openSourceDirectoryChooser(primaryStage));
        AnchorPane.setTopAnchor(sourceDirectoryChooser, 70.0 * scaleValue);
        AnchorPane.setLeftAnchor(sourceDirectoryChooser, 50.0 * scaleValue);

        sourceDirectoryPathField = new TextField();
        sourceDirectoryPathField.setEditable(false);
        sourceDirectoryPathField.setPrefSize(300 * scaleValue, 35 * scaleValue);
        AnchorPane.setTopAnchor(sourceDirectoryPathField, 70.0 * scaleValue);
        AnchorPane.setRightAnchor(sourceDirectoryPathField, 50.0 * scaleValue);
        AnchorPane.setLeftAnchor(sourceDirectoryPathField, 250.0 * scaleValue);

        targetDirectoryChooser = new Button();
        targetDirectoryChooser.setAlignment(Pos.CENTER);
        targetDirectoryChooser.setText("Target Directory");
        targetDirectoryChooser.setTextAlignment(TextAlignment.CENTER);
        targetDirectoryChooser.setPrefSize(150 * scaleValue, 35 * scaleValue);
        targetDirectoryChooser.setStyle("-fx-background-color: #0288D1;-fx-text-fill: WHITE;-fx-font-weight: bold;");
        targetDirectoryChooser.setOnAction(event -> openTargetDirectoryChooser(primaryStage));
        AnchorPane.setTopAnchor(targetDirectoryChooser, 110.0 * scaleValue);
        AnchorPane.setLeftAnchor(targetDirectoryChooser, 50.0 * scaleValue);

        targetDirectoryPathField = new TextField();
        targetDirectoryPathField.setEditable(false);
        targetDirectoryPathField.setPrefSize(300 * scaleValue, 35 * scaleValue);
        AnchorPane.setTopAnchor(targetDirectoryPathField, 110 * scaleValue);
        AnchorPane.setRightAnchor(targetDirectoryPathField, 50.0 * scaleValue);
        AnchorPane.setLeftAnchor(targetDirectoryPathField, 250 * scaleValue);

        databaseTypeLabel = new Label();
        databaseTypeLabel.setAlignment(Pos.CENTER_LEFT);
        databaseTypeLabel.setStyle("-fx-font-size: 13px;-fx-font-weight: bold;");
        databaseTypeLabel.setLayoutX(50 * scaleValue);
        databaseTypeLabel.setLayoutY(150 * scaleValue);
        databaseTypeLabel.setPrefSize(150 * scaleValue, 35 * scaleValue);
        databaseTypeLabel.setText("ERP Database Type");

        databaseTypeComboBox = new ComboBox();
        databaseTypeComboBox.setLayoutX(250 * scaleValue);
        databaseTypeComboBox.setLayoutY(150.0 * scaleValue);
        databaseTypeComboBox.setStyle("-fx-border-color: #D3D3D3; -fx-background-color: WHITE;");
        databaseTypeComboBox.setPrefSize(500 * scaleValue, 35.0 * scaleValue);
        databaseTypeComboBox.setOnAction(event -> databaseTypeChanged());

        interfaceTypeLabel = new Label();
        interfaceTypeLabel.setAlignment(Pos.CENTER_LEFT);
        interfaceTypeLabel.setStyle("-fx-font-size: 13px;-fx-font-weight: bold;");
        interfaceTypeLabel.setLayoutX(50 * scaleValue);
        interfaceTypeLabel.setLayoutY(186 * scaleValue);
        interfaceTypeLabel.setPrefSize(150 * scaleValue, 35 * scaleValue);
        interfaceTypeLabel.setText("Interface Type");

        interfaceTypeComboBox = new ComboBox();
        interfaceTypeComboBox.setLayoutX(250 * scaleValue);
        interfaceTypeComboBox.setLayoutY(190 * scaleValue);
        interfaceTypeComboBox.setStyle("-fx-border-color: #D3D3D3; -fx-background-color: WHITE;");
        interfaceTypeComboBox.setPrefSize(500 * scaleValue, 35 * scaleValue);
        interfaceTypeComboBox.setOnAction(event -> interfaceTypeChanged());

        mrpVersionLabel = new Label();
        mrpVersionLabel.setAlignment(Pos.CENTER_LEFT);
        mrpVersionLabel.setStyle("-fx-font-size: 13px;-fx-font-weight: bold;");
        mrpVersionLabel.setLayoutX(50 * scaleValue);
        mrpVersionLabel.setLayoutY(225 * scaleValue);
        mrpVersionLabel.setPrefSize(150 * scaleValue, 35 * scaleValue);
        mrpVersionLabel.setText("MRP Version");

        mrpVersionComboBox = new ComboBox();
        mrpVersionComboBox.setLayoutX(250 * scaleValue);
        mrpVersionComboBox.setLayoutY(230 * scaleValue);
        mrpVersionComboBox.setOnAction(event -> mrpVersionChanged());
        mrpVersionComboBox.setStyle("-fx-border-color: #D3D3D3; -fx-background-color: WHITE;");
        mrpVersionComboBox.setPrefSize(500 * scaleValue, 35 * scaleValue);

        exportSqlButton = new Button();
        exportSqlButton.setAlignment(Pos.CENTER);
        exportSqlButton.setText("Export SQL");
        exportSqlButton.setTextAlignment(TextAlignment.CENTER);
        exportSqlButton.setPrefSize(100.0 * scaleValue, 40.0 * scaleValue);
        exportSqlButton.setStyle("-fx-background-color: #0288D1;-fx-text-fill: WHITE;-fx-font-weight: bold;");
        exportSqlButton.setOnAction(event -> exportSqlClicked());
        AnchorPane.setTopAnchor(exportSqlButton, 280.0 * scaleValue);
        AnchorPane.setLeftAnchor(exportSqlButton, 290.0 * scaleValue);
        AnchorPane.setRightAnchor(exportSqlButton, 290.0 * scaleValue);

        logAnchorPane = new AnchorPane();
        logAnchorPane.setStyle("-fx-border-color: #D3D3D3;");
        AnchorPane.setTopAnchor(logAnchorPane, 335 * scaleValue);
        AnchorPane.setRightAnchor(logAnchorPane, 50.0 * scaleValue);
        AnchorPane.setLeftAnchor(logAnchorPane, 50.0 * scaleValue);
        AnchorPane.setBottomAnchor(logAnchorPane, 65.0 * scaleValue);

        logTextArea = new TextArea();
        logTextArea.setPrefSize(470.0 * scaleValue, 420.0 * scaleValue);
        logTextArea.setStyle("-fx-focus-color: transparent;");
        AnchorPane.setTopAnchor(logTextArea, 5.0 * scaleValue);
        AnchorPane.setRightAnchor(logTextArea, 5.0 * scaleValue);
        AnchorPane.setLeftAnchor(logTextArea, 5.0 * scaleValue);
        AnchorPane.setBottomAnchor(logTextArea, 5.0 * scaleValue);

        logAnchorPane.getChildren().addAll(logTextArea);

        progressBar = new ProgressBar(0);
        AnchorPane.setTopAnchor(progressBar, 750 * scaleValue);
        AnchorPane.setRightAnchor(progressBar, 50.0 * scaleValue);
        AnchorPane.setLeftAnchor(progressBar, 50.0 * scaleValue);
        AnchorPane.setBottomAnchor(progressBar, 15.0 * scaleValue);

        barPercent = new Text();
        barPercent.setText("0%");
        barPercent.setStyle("-fx-text-inner-color: black; -fx-font-weight: bold;");
        barPercent.setTextAlignment(TextAlignment.CENTER);
        AnchorPane.setTopAnchor(barPercent, 756 * scaleValue);
        AnchorPane.setRightAnchor(barPercent, 300.0 * scaleValue);
        AnchorPane.setLeftAnchor(barPercent, 385.0 * scaleValue);
        AnchorPane.setBottomAnchor(barPercent, 15.0 * scaleValue);

        mainAnchorPane.getChildren().addAll(
                mainMenuBar,
                aboutMenuBar,
                sourceDirectoryChooser,
                sourceDirectoryPathField,
                targetDirectoryChooser,
                targetDirectoryPathField,
                databaseTypeLabel,
                interfaceTypeLabel,
                mrpVersionLabel,
                databaseTypeComboBox,
                interfaceTypeComboBox,
                mrpVersionComboBox,
                exportSqlButton,
                logAnchorPane,
                progressBar,
                barPercent
        );
    }

    private void aboutMenuClicked() {
        aboutWindowController.start();
    }

    private void openTargetDirectoryChooser(Stage primaryStage) {
        DirectoryChooser directoryChooser = new DirectoryChooser();
        File selectedDirectory = directoryChooser.showDialog(primaryStage);

        if (selectedDirectory != null) {
            targetDirectoryPathField.setText(selectedDirectory.getAbsolutePath());
            Utils.saveAppdata("targetDirectory", selectedDirectory.getAbsolutePath());
        }
        validateInputFields();
    }

    private void openSourceDirectoryChooser(Stage primaryStage) {
        DirectoryChooser directoryChooser = new DirectoryChooser();
        File selectedDirectory = directoryChooser.showDialog(primaryStage);

        if (selectedDirectory != null) {
            sourceDirectoryPathField.setText(selectedDirectory.getAbsolutePath());
            Utils.saveAppdata("sourceDirectory", selectedDirectory.getAbsolutePath());
        }
        validateInputFields();
    }

    private void databaseTypeChanged() {
        String databaseType = getDatabaseType();
        Utils.saveAppdata("databaseType", databaseType);

        populateInterfaceType(databaseType);
        interfaceTypeComboBox.valueProperty().set(null);
        mrpVersionComboBox.valueProperty().set(null);
        validateInputFields();
    }

    private void interfaceTypeChanged() {
        String interfaceType = getInterfaceType();
        Utils.saveAppdata("interfaceType", interfaceType);
        populateMrpVersion(interfaceType);
        mrpVersionComboBox.valueProperty().set(null);
        validateInputFields();
    }

    public void mrpVersionChanged() {
        validateInputFields();
        String mrpVersion = getMrpVersion();
        Utils.saveAppdata("mrpVersion", mrpVersion);
    }

    private String makeSourceDirectory(String interfaceType, String mrpVersion, String databaseType){
        return getSourceDirectory() + File.separator + "WEB-INF" + File.separator+ "interface_setup"+ File.separator +
                interfaceType + File.separator + mrpVersion + File.separator + (databaseType.equals("ORACLE") ? "ORACLE" : "SQL Server");
    }

    public void exportSqlClicked() {
        enableDisableInputFields(true);

        try {
            String databaseType = getDatabaseType();
            String interfaceType = getInterfaceType();
            String mrpVersion = getMrpVersion();

            String sourcePath = makeSourceDirectory(interfaceType, mrpVersion, databaseType);
            String targetPath = getTargetDirectory();

            File sourceDirectory = new File(sourcePath);
            File targetDirectory = new File(targetPath);
            progressBar.setProgress(0);
            barPercent.setText("0%");

            FileCopyService fileCopyService = new FileCopyService(this, sourceDirectory, targetDirectory, progressBar, barPercent);
            fileCopyService.startCopy();
            startLogThread();
        } catch (Exception e) {
            Log.appendLog("Error while copying directory: " + e.getMessage());
        } finally {
            enableDisableInputFields(false);
        }
    }

    private void validateInputFields() {
        String allFields[] = {
                getDatabaseType(),
                getInterfaceType(),
                getMrpVersion(),
                getSourceDirectory(),
                getTargetDirectory()
        };

        boolean allFieldsArePopulated = true;
        for (String field : allFields) {
            if (StringUtils.isNullorEmpty(field)) {
                allFieldsArePopulated = false;
                break;
            }
        }

        if (allFieldsArePopulated) {
            exportSqlButton.setDisable(false);
        } else {
            exportSqlButton.setDisable(true);
        }
    }

    private void enableDisableInputFields(boolean value) {
        sourceDirectoryChooser.setDisable(value);
        targetDirectoryChooser.setDisable(value);
        databaseTypeComboBox.setDisable(value);
        interfaceTypeComboBox.setDisable(value);
        mrpVersionComboBox.setDisable(value);
        exportSqlButton.setDisable(value);
    }

    private String getSourceDirectory() {
        return StringUtils.toStringValue(this.sourceDirectoryPathField.getText());
    }

    private String getTargetDirectory() {
        return StringUtils.toStringValue(this.targetDirectoryPathField.getText());
    }

    private String getDatabaseType() {
        return StringUtils.toStringValue(this.databaseTypeComboBox.getValue());
    }

    private String getInterfaceType() {
        return StringUtils.toStringValue(this.interfaceTypeComboBox.getValue());
    }

    private String getMrpVersion() {
        return StringUtils.toStringValue(this.mrpVersionComboBox.getValue());
    }

    private void populateInterfaceType(String databaseType) {
        if (Enums.DATABASE_TYPE.ORACLE.equals(databaseType)) {
            String interfaceTypes[] = {Enums.INTERFACE_TYPE.DELTEK.getValue(), Enums.INTERFACE_TYPE.ORACLE.getValue()};
            interfaceTypeComboBox.setItems(FXCollections.observableArrayList(interfaceTypes));
        } else if (Enums.DATABASE_TYPE.MSSQL.equals(databaseType)) {
            String interfaceTypes[] = {Enums.INTERFACE_TYPE.DELTEK.getValue()};
            interfaceTypeComboBox.setItems(FXCollections.observableArrayList(interfaceTypes));
        }
    }

    private void populateMrpVersion(String interfaceType) {
        if (Enums.INTERFACE_TYPE.DELTEK.equals(interfaceType)) {
            String mrpVersions[] = {
                    Enums.MRP_VERSION.V7p0.getValue(),
                    Enums.MRP_VERSION.V7p1.getValue(),
                    Enums.MRP_VERSION.V7p1p1p42.getValue()
            };
            mrpVersionComboBox.setItems(FXCollections.observableArrayList(mrpVersions));
        } else if (Enums.INTERFACE_TYPE.ORACLE.equals(interfaceType)) {
            String mrpVersions[] = {
                    Enums.MRP_VERSION.R12.getValue(),
                    Enums.MRP_VERSION.R12p2p5.getValue(),
                    Enums.MRP_VERSION.V11p5p10.getValue()
            };
            mrpVersionComboBox.setItems(FXCollections.observableArrayList(mrpVersions));
        }
    }

    private void populateInputFields() {
        String sourceDir = Utils.getAppdata("sourceDirectory");
        sourceDirectoryPathField.setText(sourceDir);

        String targetDir = Utils.getAppdata("targetDirectory");
        targetDirectoryPathField.setText(targetDir);

        String databaseTypes[] = {Enums.DATABASE_TYPE.ORACLE.getValue(), Enums.DATABASE_TYPE.MSSQL.getValue()};
        databaseTypeComboBox.setItems(FXCollections.observableArrayList(databaseTypes));
        String databaseType = Utils.getAppdata("databaseType");
        if (!StringUtils.isNullorEmpty(databaseType)) {
            databaseTypeComboBox.setValue(databaseType);
            populateInterfaceType(databaseType);
            String interfaceType = Utils.getAppdata("interfaceType");
            if (!StringUtils.isNullorEmpty(interfaceType)) {
                interfaceTypeComboBox.setValue(interfaceType);
                populateMrpVersion(interfaceType);
                String mrpVersion = Utils.getAppdata("mrpVersion");
                if (!StringUtils.isNullorEmpty(mrpVersion)) {
                    mrpVersionComboBox.setValue(mrpVersion);
                }
            }
        }
    }

    public void initialize(Stage primaryStage) {
        initUiElements(primaryStage);
        populateInputFields();
        validateInputFields();

        Log.mainWindowController = this;
        detailedLogScreenText = new StringBuilder();
        aboutWindowController = new AboutWindowController();
        fileCopyUtils = new FileCopyUtils();
    }

    public void start(Stage primaryStage) throws Exception {
        initialize(primaryStage);
        Scene scene = new Scene(mainAnchorPane);
        primaryStage.setScene(scene);
        Image icon = new Image("/images/TIPQA.png");
        primaryStage.getIcons().add(icon);
        primaryStage.setTitle("TipQA SQL View Utility");
        primaryStage.show();
    }

    public void updateDetailsLogScreen(String logText) {
        detailedLogScreenText.append(logText);
    }

    private void startLogThread() {
        logTask = new Task<Void>() {
            @Override
            protected Void call() throws Exception {
                while (true) {
                    Thread.sleep(100);
                    if (detailedLogScreenText.length() > 0) {
                        Platform.runLater(() -> {
                            logTextArea.appendText(detailedLogScreenText.toString() + "\n");
                            detailedLogScreenText.setLength(0);
                        });
                    }
                }
            }
        };
        new Thread(logTask).start();
    }

    public void processFinished() {
        String text = "Export SQL Finished!";
        Log.appendLog(text);
        Log.appendLineBreak();
        //For making sure all the log is written in the detailed log screen.
        try {
            Thread.sleep(100);
            logTask = null;
        } catch (InterruptedException e) {
            e.printStackTrace();
        }
    }
}
