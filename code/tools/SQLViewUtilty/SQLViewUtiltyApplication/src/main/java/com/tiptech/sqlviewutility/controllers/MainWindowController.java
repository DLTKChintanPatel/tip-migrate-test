package com.tiptech.sqlviewutility.controllers;

import com.tiptech.sqlviewutility.entities.Settings;
import com.tiptech.sqlviewutility.entities.enums.Enums;
import com.tiptech.sqlviewutility.services.FileCopyService;
import com.tiptech.sqlviewutility.utils.FileCopyUtils;
import com.tiptech.sqlviewutility.utils.Log;
import com.tiptech.sqlviewutility.utils.StringUtils;
import com.tiptech.sqlviewutility.utils.Utils;
import javafx.application.Platform;
import javafx.beans.binding.Bindings;
import javafx.beans.value.ChangeListener;
import javafx.beans.value.ObservableValue;
import javafx.collections.FXCollections;
import javafx.collections.ObservableList;
import javafx.concurrent.Task;
import javafx.geometry.Pos;
import javafx.scene.Scene;
import javafx.scene.control.*;
import javafx.scene.image.Image;
import javafx.scene.layout.AnchorPane;
import javafx.scene.layout.HBox;
import javafx.scene.text.Text;
import javafx.scene.text.TextAlignment;
import javafx.stage.DirectoryChooser;
import javafx.stage.Stage;

import java.io.*;
import java.net.URISyntaxException;
import java.util.ArrayList;
import java.util.Enumeration;
import java.util.List;
import java.util.Optional;
import java.util.jar.JarEntry;
import java.util.jar.JarFile;

public class MainWindowController {
    MenuBar mainMenuBar;
    MenuBar aboutMenuBar;
    Menu aboutMenu;
    AnchorPane mainAnchorPane;
    AnchorPane logAnchorPane;
    Label aboutMenuLabel;
    TextField targetDirectoryPathField;
    public TextField viewOwnerTextField;
    public TextField tableOwnerTextField;
    public TextField indexOwnerTextField;
    public TextField indexTableSpaceTextField;
    Label databaseTypeLabel;
    Label interfaceTypeLabel;
    Label mrpVersionLabel;
    Label viewOwnerLabel;
    Label tableOwnerLabel;
    Label indexOwnerLabel;
    Label indexTableSpaceLabel;
    Label viewSelectionMethodLabel;
    Label costpointViewsVersionLabel;
    Label oracleViewsVersionLabel;
    Label costpointCloudLabel;
    ComboBox databaseTypeComboBox;
    ComboBox interfaceTypeComboBox;
    ComboBox mrpVersionComboBox;
    Button exportSqlButton;
    Button targetDirectoryChooser;
    TextArea logTextArea;
    ProgressBar progressBar;
    Text barPercent;
    HBox viewSelectionMethodGroupBox;
    RadioButton defaultViews;
    RadioButton customizeViews;
    ToggleGroup viewSelectionMethod;

    double scaleValue = 0.8;
    StringBuilder detailedLogScreenText;
    AboutWindowController aboutWindowController;
    FileCopyUtils fileCopyUtils;

    Task<Void> logTask;

    public void initUiElements(Stage primaryStage) {
        this.scaleValue = Settings.SCALE_VALUE;
        mainAnchorPane = new AnchorPane();
        mainAnchorPane.setMaxSize(Settings.WINDOW_WIDTH * scaleValue, Settings.WINDOW_HEIGHT * scaleValue);
        mainAnchorPane.setMinSize(Settings.WINDOW_WIDTH * scaleValue, Settings.WINDOW_HEIGHT * scaleValue);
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

        targetDirectoryChooser = new Button();
        targetDirectoryChooser.setAlignment(Pos.CENTER);
        targetDirectoryChooser.setText("Target Directory");
        targetDirectoryChooser.setTextAlignment(TextAlignment.CENTER);
        targetDirectoryChooser.setPrefSize(150 * scaleValue, 35 * scaleValue);
        targetDirectoryChooser.setStyle("-fx-background-color: #0288D1;-fx-text-fill: WHITE;-fx-font-weight: bold;");
        targetDirectoryChooser.setOnAction(event -> openTargetDirectoryChooser(primaryStage));
        AnchorPane.setTopAnchor(targetDirectoryChooser, 70.0 * scaleValue);
        AnchorPane.setLeftAnchor(targetDirectoryChooser, 50.0 * scaleValue);

        targetDirectoryPathField = new TextField();
        targetDirectoryPathField.setEditable(false);
        targetDirectoryPathField.setPrefSize(300 * scaleValue, 35 * scaleValue);
        AnchorPane.setTopAnchor(targetDirectoryPathField, 70 * scaleValue);
        AnchorPane.setRightAnchor(targetDirectoryPathField, 50.0 * scaleValue);
        AnchorPane.setLeftAnchor(targetDirectoryPathField, 250 * scaleValue);

        databaseTypeLabel = new Label();
        databaseTypeLabel.setAlignment(Pos.CENTER_LEFT);
        databaseTypeLabel.setStyle("-fx-font-size: 13px;-fx-font-weight: bold;");
        databaseTypeLabel.setLayoutX(50 * scaleValue);
        databaseTypeLabel.setLayoutY(110 * scaleValue);
        databaseTypeLabel.setPrefSize(150 * scaleValue, 35 * scaleValue);
        databaseTypeLabel.setText("ERP Database Type");

        databaseTypeComboBox = new ComboBox();
        databaseTypeComboBox.setLayoutX(250 * scaleValue);
        databaseTypeComboBox.setLayoutY(110.0 * scaleValue);
        databaseTypeComboBox.setStyle("-fx-border-color: #D3D3D3; -fx-background-color: WHITE;");
        databaseTypeComboBox.setPrefSize(500 * scaleValue, 35.0 * scaleValue);
        databaseTypeComboBox.setOnAction(event -> databaseTypeChanged());

        interfaceTypeLabel = new Label();
        interfaceTypeLabel.setAlignment(Pos.CENTER_LEFT);
        interfaceTypeLabel.setStyle("-fx-font-size: 13px;-fx-font-weight: bold;");
        interfaceTypeLabel.setLayoutX(50 * scaleValue);
        interfaceTypeLabel.setLayoutY(150 * scaleValue);
        interfaceTypeLabel.setPrefSize(150 * scaleValue, 35 * scaleValue);
        interfaceTypeLabel.setText("Interface Type");

        interfaceTypeComboBox = new ComboBox();
        interfaceTypeComboBox.setLayoutX(250 * scaleValue);
        interfaceTypeComboBox.setLayoutY(150 * scaleValue);
        interfaceTypeComboBox.setStyle("-fx-border-color: #D3D3D3; -fx-background-color: WHITE;");
        interfaceTypeComboBox.setPrefSize(500 * scaleValue, 35 * scaleValue);
        interfaceTypeComboBox.setOnAction(event -> interfaceTypeChanged());

        mrpVersionLabel = new Label();
        mrpVersionLabel.setAlignment(Pos.CENTER_LEFT);
        mrpVersionLabel.setStyle("-fx-font-size: 13px;-fx-font-weight: bold;");
        mrpVersionLabel.setLayoutX(50 * scaleValue);
        mrpVersionLabel.setLayoutY(186 * scaleValue);
        mrpVersionLabel.setPrefSize(150 * scaleValue, 35 * scaleValue);
        mrpVersionLabel.setText("MRP Version");

        mrpVersionComboBox = new ComboBox();
        mrpVersionComboBox.setLayoutX(250 * scaleValue);
        mrpVersionComboBox.setLayoutY(190 * scaleValue);
        mrpVersionComboBox.setOnAction(event -> mrpVersionChanged());
        mrpVersionComboBox.setStyle("-fx-border-color: #D3D3D3; -fx-background-color: WHITE;");
        mrpVersionComboBox.setPrefSize(500 * scaleValue, 35 * scaleValue);

        viewOwnerLabel = new Label();
        viewOwnerLabel.setAlignment(Pos.CENTER_LEFT);
        viewOwnerLabel.setStyle("-fx-font-size: 13px;-fx-font-weight: bold;");
        viewOwnerLabel.setLayoutX(50 * scaleValue);
        viewOwnerLabel.setLayoutY(230 * scaleValue);
        viewOwnerLabel.setPrefSize(160 * scaleValue, 35 * scaleValue);
        viewOwnerLabel.setText("View Owner/Schema");

        viewOwnerTextField = new TextField();
        viewOwnerTextField.setEditable(true);
        viewOwnerTextField.setPrefSize(500 * scaleValue, 35 * scaleValue);
        viewOwnerTextField.setLayoutX(250 * scaleValue);
        viewOwnerTextField.setLayoutY(230 * scaleValue);
        viewOwnerTextField.focusedProperty().addListener(new ChangeListener<Boolean>() {
            @Override
            public void changed(ObservableValue<? extends Boolean> observable, Boolean oldValue, Boolean newValue) {
                if (!newValue) {
                    viewOwnerChanged();
                }
            }
        });

        tableOwnerLabel = new Label();
        tableOwnerLabel.setAlignment(Pos.CENTER_LEFT);
        tableOwnerLabel.setStyle("-fx-font-size: 13px;-fx-font-weight: bold;");
        tableOwnerLabel.setLayoutX(50 * scaleValue);
        tableOwnerLabel.setLayoutY(270 * scaleValue);
        tableOwnerLabel.setPrefSize(165 * scaleValue, 35 * scaleValue);
        tableOwnerLabel.setText("Table Owner/Schema");

        tableOwnerTextField = new TextField();
        tableOwnerTextField.setEditable(true);
        tableOwnerTextField.setPrefSize(500 * scaleValue, 35 * scaleValue);
        tableOwnerTextField.setLayoutX(250 * scaleValue);
        tableOwnerTextField.setLayoutY(270 * scaleValue);
        tableOwnerTextField.focusedProperty().addListener(new ChangeListener<Boolean>() {
            @Override
            public void changed(ObservableValue<? extends Boolean> observable, Boolean oldValue, Boolean newValue) {
                if (!newValue) {
                    tableOwnerChanged();
                }
            }
        });

        indexOwnerLabel = new Label();
        indexOwnerLabel.setAlignment(Pos.CENTER_LEFT);
        indexOwnerLabel.setStyle("-fx-font-size: 13px;-fx-font-weight: bold;");
        indexOwnerLabel.setLayoutX(50 * scaleValue);
        indexOwnerLabel.setLayoutY(310 * scaleValue);
        indexOwnerLabel.setPrefSize(165 * scaleValue, 35 * scaleValue);
        indexOwnerLabel.setText("Index Owner/Schema");

        indexOwnerTextField = new TextField();
        indexOwnerTextField.setEditable(true);
        indexOwnerTextField.setPrefSize(500 * scaleValue, 35 * scaleValue);
        indexOwnerTextField.setLayoutX(250 * scaleValue);
        indexOwnerTextField.setLayoutY(310 * scaleValue);
        indexOwnerTextField.focusedProperty().addListener(new ChangeListener<Boolean>() {
            @Override
            public void changed(ObservableValue<? extends Boolean> observable, Boolean oldValue, Boolean newValue) {
                if (!newValue) {
                    indexOwnerChanged();
                }
            }
        });

        indexTableSpaceLabel = new Label();
        indexTableSpaceLabel.setAlignment(Pos.CENTER_LEFT);
        indexTableSpaceLabel.setStyle("-fx-font-size: 13px;-fx-font-weight: bold;");
        indexTableSpaceLabel.setLayoutX(50 * scaleValue);
        indexTableSpaceLabel.setLayoutY(350 * scaleValue);
        indexTableSpaceLabel.setPrefSize(165 * scaleValue, 35 * scaleValue);
        indexTableSpaceLabel.setText("Index Table Space");

        indexTableSpaceTextField = new TextField();
        indexTableSpaceTextField.setEditable(true);
        indexTableSpaceTextField.setPrefSize(500 * scaleValue, 35 * scaleValue);
        indexTableSpaceTextField.setLayoutX(250 * scaleValue);
        indexTableSpaceTextField.setLayoutY(350 * scaleValue);
        indexTableSpaceTextField.focusedProperty().addListener(new ChangeListener<Boolean>() {
            @Override
            public void changed(ObservableValue<? extends Boolean> observable, Boolean oldValue, Boolean newValue) {
                if (!newValue) {
                    indexTableSpaceChanged();
                }
            }
        });

        viewSelectionMethodLabel = new Label();
        viewSelectionMethodLabel.setAlignment(Pos.CENTER_LEFT);
        viewSelectionMethodLabel.setStyle("-fx-font-size: 13px;-fx-font-weight: bold;");
        viewSelectionMethodLabel.setLayoutX(50 * scaleValue);
        viewSelectionMethodLabel.setLayoutY(390 * scaleValue);
        viewSelectionMethodLabel.setPrefSize(190 * scaleValue, 35 * scaleValue);
        viewSelectionMethodLabel.setText("View Selection Method");

        viewSelectionMethod = new ToggleGroup();
        defaultViews = new RadioButton("Default Views");
        defaultViews.setToggleGroup(viewSelectionMethod);
        defaultViews.setSelected(true);
        customizeViews = new RadioButton("Customize Views");
        customizeViews.setToggleGroup(viewSelectionMethod);
        viewSelectionMethodGroupBox = new HBox(defaultViews, customizeViews);
        viewSelectionMethodGroupBox.setPrefSize(500 * scaleValue, 35 * scaleValue);
        viewSelectionMethodGroupBox.setLayoutX(250 * scaleValue);
        viewSelectionMethodGroupBox.setLayoutY(390 * scaleValue);
        viewSelectionMethodGroupBox.setSpacing(10);
        viewSelectionMethodGroupBox.setStyle("-fx-border-color: -fx-base;");

        costpointViewsVersionLabel = new Label();
        costpointViewsVersionLabel.setAlignment(Pos.CENTER_LEFT);
        costpointViewsVersionLabel.setStyle("-fx-font-size: 13px;-fx-font-weight: bold;");
        costpointViewsVersionLabel.setLayoutX(50 * scaleValue);
        costpointViewsVersionLabel.setLayoutY(430 * scaleValue);
        costpointViewsVersionLabel.setMinWidth(290);
        costpointViewsVersionLabel.setPrefSize(165 * scaleValue, 35 * scaleValue);
        costpointViewsVersionLabel.setVisible(false);
        costpointViewsVersionLabel.setText("Costpoint Views Compatibility Version:   1.10");

        oracleViewsVersionLabel = new Label();
        oracleViewsVersionLabel.setAlignment(Pos.CENTER_LEFT);
        oracleViewsVersionLabel.setStyle("-fx-font-size: 13px;-fx-font-weight: bold;");
        oracleViewsVersionLabel.setLayoutX(50 * scaleValue);
        oracleViewsVersionLabel.setLayoutY(430 * scaleValue);
        oracleViewsVersionLabel.setMinWidth(290);
        oracleViewsVersionLabel.setPrefSize(165 * scaleValue, 35 * scaleValue);
        oracleViewsVersionLabel.setVisible(false);
        oracleViewsVersionLabel.setText("Oracle Views Compatibility Version:   1.1");

        costpointCloudLabel = new Label();
        costpointCloudLabel.setAlignment(Pos.CENTER_RIGHT);
        costpointCloudLabel.setStyle("-fx-font-size: 13px;-fx-font-weight: bold;");
        costpointCloudLabel.setLayoutX(400 * scaleValue);
        costpointCloudLabel.setLayoutY(430 * scaleValue);
        costpointCloudLabel.setMinWidth(290);
        costpointCloudLabel.setPrefSize(165 * scaleValue, 35 * scaleValue);
        costpointCloudLabel.setVisible(false);
        costpointCloudLabel.setText("Please create ticket with GCCM/GCCS.");

        exportSqlButton = new Button();
        exportSqlButton.setAlignment(Pos.CENTER);
        exportSqlButton.setText("Export SQL");
        exportSqlButton.setTextAlignment(TextAlignment.CENTER);
        exportSqlButton.setPrefSize(100.0 * scaleValue, 40.0 * scaleValue);
        exportSqlButton.setStyle("-fx-background-color: #0288D1;-fx-text-fill: WHITE;-fx-font-weight: bold;");
        exportSqlButton.setOnAction(event -> exportSqlClicked(primaryStage));
        AnchorPane.setTopAnchor(exportSqlButton, 470.0 * scaleValue);
        AnchorPane.setLeftAnchor(exportSqlButton, 290.0 * scaleValue);
        AnchorPane.setRightAnchor(exportSqlButton, 290.0 * scaleValue);

        logAnchorPane = new AnchorPane();
        logAnchorPane.setStyle("-fx-border-color: #D3D3D3;");
        AnchorPane.setTopAnchor(logAnchorPane, 525 * scaleValue);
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
        AnchorPane.setTopAnchor(progressBar, 990 * scaleValue);
        AnchorPane.setRightAnchor(progressBar, 50.0 * scaleValue);
        AnchorPane.setLeftAnchor(progressBar, 50.0 * scaleValue);
        AnchorPane.setBottomAnchor(progressBar, 15.0 * scaleValue);

        barPercent = new Text();
        barPercent.setText("0%");
        barPercent.setStyle("-fx-text-inner-color: black; -fx-font-weight: bold;");
        barPercent.setTextAlignment(TextAlignment.CENTER);
        AnchorPane.setTopAnchor(barPercent, 995 * scaleValue);
        AnchorPane.setRightAnchor(barPercent, 300.0 * scaleValue);
        AnchorPane.setLeftAnchor(barPercent, 385.0 * scaleValue);
        AnchorPane.setBottomAnchor(barPercent, 15.0 * scaleValue);

        mainAnchorPane.getChildren().addAll(
                mainMenuBar,
                aboutMenuBar,
                targetDirectoryChooser,
                targetDirectoryPathField,
                databaseTypeLabel,
                interfaceTypeLabel,
                mrpVersionLabel,
                viewOwnerLabel,
                tableOwnerLabel,
                indexOwnerLabel,
                indexTableSpaceLabel,
                databaseTypeComboBox,
                interfaceTypeComboBox,
                mrpVersionComboBox,
                viewOwnerTextField,
                tableOwnerTextField,
                indexOwnerTextField,
                indexTableSpaceTextField,
                exportSqlButton,
                logAnchorPane,
                progressBar,
                barPercent,
                viewSelectionMethodGroupBox,
                viewSelectionMethodLabel,
                costpointViewsVersionLabel,
                oracleViewsVersionLabel,
                costpointCloudLabel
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
        }
        validateInputFields();
    }

    private void databaseTypeChanged() {
        String databaseType = getDatabaseType();
        populateInterfaceType(databaseType);
        interfaceTypeComboBox.valueProperty().set(null);
        mrpVersionComboBox.valueProperty().set(null);
        validateInputFields();
    }

    private void interfaceTypeChanged() {
        String interfaceType = getInterfaceType();
        populateMrpVersion(interfaceType);
        mrpVersionComboBox.valueProperty().set(null);
        validateInputFields();
        if (Enums.INTERFACE_TYPE.DELTEK.equals(interfaceType)) {
            costpointViewsVersionLabel.setVisible(true);
            oracleViewsVersionLabel.setVisible(false);
        } else if (Enums.INTERFACE_TYPE.ORACLE.equals(interfaceType)) {
            costpointViewsVersionLabel.setVisible(false);
            oracleViewsVersionLabel.setVisible(true);
        } else {
            costpointViewsVersionLabel.setVisible(false);
            oracleViewsVersionLabel.setVisible(false);
        }
    }

    public void mrpVersionChanged() {
        if(Enums.MRP_VERSION.DeltekCloudV8px.getValue().equals(getMrpVersion())){
            viewOwnerTextField.setDisable(true);
            tableOwnerTextField.setDisable(true);
            indexOwnerTextField.setDisable(true);
            indexTableSpaceTextField.setDisable(true);
            viewSelectionMethodGroupBox.setDisable(true);
            costpointCloudLabel.setVisible(true);
        } else {
            viewOwnerTextField.setDisable(false);
            tableOwnerTextField.setDisable(false);
            indexOwnerTextField.setDisable(false);
            indexTableSpaceTextField.setDisable(false);
            viewSelectionMethodGroupBox.setDisable(false);
            costpointCloudLabel.setVisible(false);
        }

        validateInputFields();
    }

    private void viewOwnerChanged() {
        String viewOwner = getViewOwner();
        if (StringUtils.isNullorEmpty(viewOwner)) {
            viewOwnerTextField.setText("TIPQAVIEWPROFILE");
        }
        if (viewOwner != null) {
            Utils.saveAppdata("viewOwner", viewOwner);
        }
    }

    private void tableOwnerChanged() {
        String tableOwner = getTableOwner();
        if (StringUtils.isNullorEmpty(tableOwner)) {
            tableOwnerTextField.setText("TIPQATABLEPROFILE");
        }
        if (tableOwner != null) {
            Utils.saveAppdata("tableOwner", tableOwner);
        }
    }

    private void indexOwnerChanged() {
        String indexOwner = getIndexOwner();
        if (StringUtils.isNullorEmpty(indexOwner)) {
            indexOwnerTextField.setText("TIPQAINDEXPROFILE");
        }
        if (indexOwner != null) {
            Utils.saveAppdata("indexOwner", indexOwner);
        }
    }

    private void indexTableSpaceChanged() {
        String indexTableSpace = getIndexTableSpace();
        if (StringUtils.isNullorEmpty(indexTableSpace)) {
            indexTableSpaceTextField.setText("TIPQAINDEXTABLESPACE");
        }
        if (indexTableSpace != null) {
            Utils.saveAppdata("indexTableSpace", indexTableSpace);
        }
    }

    private String makeSourceDirectory(String interfaceType, String mrpVersion, String databaseType){
        // Updated directory names with case match
        interfaceType = "ORACLE".equals(interfaceType) ? "Oracle" : "Deltek";
        databaseType = "ORACLE".equals(databaseType) ? "Oracle" : "SQL Server";

        return getSourceDirectory() + File.separator + "interface_setup" + File.separator + interfaceType + File.separator + mrpVersion + File.separator + databaseType;
    }

    public void copyViewsFromResource() throws IOException, URISyntaxException {
        String viewDirectoryPath = getSourceDirectory();
        File viewDirectory = new File(viewDirectoryPath);
        //URL viewResourceURL = getClass().getResource("/interface_setup");
        //File viewResourceDirectory = new File(viewResourceURL.getPath());

        Log.appendLog("Getting interface setup files");

        viewDirectory.mkdirs();
        if (!viewDirectory.exists()) {
            Log.appendLog("Error creating view directory");
        }

        String jarFileLocation = System.getProperty("user.dir") + File.separator + "SQLViewUtility.jar";
        File jarFile = new File(jarFileLocation);

        final JarFile jar = new JarFile(jarFile);
        final Enumeration<JarEntry> entries = jar.entries();

        while (entries.hasMoreElements()) {
            JarEntry entry = entries.nextElement();
            final String name = entry.getName();
            if (name.contains("interface_setup")) {
                final String pathName = name.replaceAll("/", "\\\\");
                final String fileName = pathName.substring(pathName.lastIndexOf("\\") + 1);
                String viewFilePath = viewDirectoryPath + File.separator + pathName;
                if (Settings.os.contains("linux")) {
                    viewFilePath = viewFilePath.replaceAll("\\\\", "/");
                }
                if (StringUtils.isNullorEmpty(fileName)) {
                    File viewFileDir = new File(viewFilePath);
                    viewFileDir.mkdirs();
                } else try (InputStream inputStream = jar.getInputStream(entry);
                  FileOutputStream outputStream = new FileOutputStream(viewFilePath);) {
                    int fileData = inputStream.read();
                    while (fileData != -1) {
                        outputStream.write(fileData);
                        fileData = inputStream.read();
                    }
                } catch (Exception ex) {
                    Log.appendLog("Cannot read/write file: " + fileName + " " + ex);
                    ex.printStackTrace();
                }
            }
        }
        jar.close();

        //FileUtils.copyDirectory(viewResourceDirectory, viewDirectory);

    }

    public void exportSqlClicked(Stage primaryStage) {
        enableDisableInputFields(true);

        try {
            String databaseType = getDatabaseType();
            String interfaceType = getInterfaceType();
            String mrpVersion = getMrpVersion();

            copyViewsFromResource();

            String sourcePath = makeSourceDirectory(interfaceType, mrpVersion, databaseType);
            String targetPath = getTargetDirectory();

            File sourceDirectory = new File(sourcePath);
            File targetDirectory = new File(targetPath);
            String tipqaViewFilePath = targetDirectory + File.separator + "TIPQA_VIEW.sql";
            File tipqaViewFile = new File(tipqaViewFilePath);
            if (tipqaViewFile.exists()) {
                Alert fileExists = new Alert(Alert.AlertType.NONE,
                        "You will be overwriting an existing TIPQAViews.sql file. Do you wish to continue?",
                        ButtonType.YES,
                        ButtonType.NO);
                fileExists.initOwner(primaryStage);
                fileExists.setResizable(true);
                fileExists.setTitle("TIPQA_VIEW.sql File Already Exists");
                DialogPane dialogPane = fileExists.getDialogPane();

                Stage fileExistsStage = (Stage) dialogPane.getScene().getWindow();
                fileExistsStage.getIcons().add(new Image("/images/DeltekTip.png"));

                Optional<ButtonType> result = fileExists.showAndWait();
                if (result.get() == ButtonType.NO) {
                    return;
                }
            }
            if(!mrpVersion.equals(Enums.MRP_VERSION.DeltekCloudV8px.getValue())) {
                Boolean success = generateTipqaViewFile(sourcePath, primaryStage);
                if (!success) {
                    return;
                }
            } else {
                Boolean success = generateTipqaViewFileCloud(sourcePath);
                if (!success) {
                    return;
                }
            }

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

    private Boolean generateTipqaViewFile(String sourcePath, Stage primaryStage) {
        try {
            String tipqaViewFilePath = sourcePath + File.separator + "TIPQA_VIEW.sql";
            File tipqaViewFile = new File(tipqaViewFilePath);
            if (!tipqaViewFile.exists()) {
                tipqaViewFile.createNewFile();
            }
            String viewDriverFilePath = sourcePath + File.separator + "Views" + File.separator + "driver.txt";
            File viewDriverFile = new File(viewDriverFilePath);
            if (!viewDriverFile.exists()) {
                return false;
            }
            BufferedReader viewDriver = new BufferedReader(new FileReader(viewDriverFilePath));
            String viewDriverLine;
            List<String> viewList = new ArrayList<>();
            while ((viewDriverLine = viewDriver.readLine()) != null) {
                viewList.add(viewDriverLine);
            }
            String viewFilePath;
            String viewName;
            String viewSQLFileLine;
            for (int i = 0; i < viewList.size(); i++) {
                viewName = viewList.get(i).replace("_MULTIPLE", "");
                if (viewList.get(i).contains("_MULTIPLE") && customizeViews.isSelected()) {
                    String customView = getCustomView(viewName, sourcePath, primaryStage);
                    if (StringUtils.isNullorEmpty(customView)) {
                        return false;
                    }
                    Log.appendLog(viewName + " selection: " + customView);
                    viewFilePath = sourcePath + File.separator + "Views" + File.separator + viewName + File.separator + customView + ".sql";
                } else {
                    viewFilePath = sourcePath + File.separator + "Views" + File.separator + viewName + ".sql";
                }

                BufferedWriter tipqaViewSQLFile = new BufferedWriter(new FileWriter(tipqaViewFilePath, i != 0));
                BufferedReader viewSQLFile = new BufferedReader(new FileReader(viewFilePath));
                tipqaViewSQLFile.newLine();
                while ((viewSQLFileLine = viewSQLFile.readLine()) != null) {
                    tipqaViewSQLFile.write("\n" + viewSQLFileLine);
                }
                tipqaViewSQLFile.close();
                viewSQLFile.close();
            }
            return true;
        } catch (Exception e) {
            return false;
        }
    }

    private static String getCustomView(String viewType, String sourcePath, Stage primaryStage) {
        Alert alert = new Alert(Alert.AlertType.NONE);
        alert.initOwner(primaryStage);
        alert.setResizable(true);

        DialogPane dialogPane = alert.getDialogPane();

        Stage alertStage = (Stage) dialogPane.getScene().getWindow();
        alertStage.getIcons().add(new Image("/images/DeltekTip.png"));

        String customViewPath = sourcePath + File.separator + "Views" + File.separator + viewType;
        File customViewFolder = new File(customViewPath);
        File [] listOfCustomViews = customViewFolder.listFiles();

        ListView listView = new ListView();
        listView.getStyleClass().clear();
        ObservableList items = listView.getItems();
        String viewFileName;
        int fileExtensionPeriodPos;
        int itemSize = 0;
        for (int i = 0; i < listOfCustomViews.length; i++) {
            viewFileName = listOfCustomViews[i].getName();
            fileExtensionPeriodPos = viewFileName.lastIndexOf('.');
            if (fileExtensionPeriodPos > 0) {
                viewFileName = viewFileName.substring(0, fileExtensionPeriodPos);
            }
            items.add(viewFileName);
            if (viewFileName.length() > itemSize) {
                itemSize = viewFileName.length();
            }
        }
        listView.setEditable(false);
        listView.prefHeightProperty().bind(Bindings.size(items).multiply(45));

        dialogPane.setContent(listView);
        listView.getSelectionModel().select(0);

        alert.setTitle("Select View Options for " + viewType);
        int titleSize = alert.getTitle().length();
        int maxSize;
        if (titleSize >= itemSize) {
            maxSize = titleSize;
        } else {
            maxSize = itemSize;
        }
        dialogPane.setPrefWidth(maxSize * 10);
        ButtonType selectButton = new ButtonType("Select", ButtonBar.ButtonData.APPLY);
        alert.getButtonTypes().clear();
        alert.getButtonTypes().addAll(selectButton);
        alert.getButtonTypes().addAll(ButtonType.CANCEL);
        ButtonType buttonType = alert.showAndWait().orElse(ButtonType.CANCEL);

        Object selectedItem = listView.getSelectionModel().getSelectedItem();
        return (buttonType == selectButton) ?
                (String) selectedItem :
                "";
    }

    private boolean generateTipqaViewFileCloud(String sourcePath) {
        //generate TIPQA_VIEW list of sql to run
        try {
            String tipqaViewFilePath = sourcePath + File.separator + "TIPQA_VIEW.sql";
            File tipqaViewFile = new File(tipqaViewFilePath);
            if (!tipqaViewFile.exists()) {
                tipqaViewFile.createNewFile();
            }
            BufferedWriter tipqaViewSQLFile = new BufferedWriter(new FileWriter(tipqaViewFilePath));
            if("ORACLE".equals(getDatabaseType())) {
                tipqaViewSQLFile.write("\n" + "set serveroutput on");
                tipqaViewSQLFile.write("\n" + "set echo off");
                tipqaViewSQLFile.write("\n" + "set feedback off");
                tipqaViewSQLFile.newLine();
                tipqaViewSQLFile.write("\n" + "WHENEVER SQLERROR EXIT SQL.SQLCODE");
                tipqaViewSQLFile.newLine();
                tipqaViewSQLFile.write("\n" + "EXECUTE DBMS_OUTPUT.PUT_LINE ('Creating Tables and Indexes');");
                File indexFilePath = new File(sourcePath + File.separator + "Indexes");
                for (final File fileEntry : indexFilePath.listFiles()) {
                    tipqaViewSQLFile.write("\n" + "@Indexes" + File.separator + fileEntry.getName());
                }
                tipqaViewSQLFile.write("\n" + "EXECUTE DBMS_OUTPUT.PUT_LINE ('Successfully Completed Creating Tables and Indexes');");
                tipqaViewSQLFile.newLine();
                tipqaViewSQLFile.write("\n" + "EXECUTE DBMS_OUTPUT.PUT_LINE ('Creating Views');");
                File viewsFilePath = new File(sourcePath + File.separator + "Views");
                for (final File fileEntry : viewsFilePath.listFiles()) {
                    tipqaViewSQLFile.write("\n" + "@Views" + File.separator + fileEntry.getName());
                }
                tipqaViewSQLFile.write("\n" + "EXECUTE DBMS_OUTPUT.PUT_LINE ('Successfully Completed Creating Views');");
                tipqaViewSQLFile.newLine();
                tipqaViewSQLFile.write("\n" + "EXIT;");
                tipqaViewSQLFile.close();
            } else {
                //MSSQL Logic
                tipqaViewSQLFile.write( ":on error exit");
                tipqaViewSQLFile.newLine();
                tipqaViewSQLFile.write("\n" + "PRINT ('Creating Tables and Indexes');");
                tipqaViewSQLFile.write("\n" + "go");
                File indexFilePath = new File(sourcePath + File.separator + "Indexes");
                for (final File fileEntry : indexFilePath.listFiles()) {
                    tipqaViewSQLFile.write("\n" + ":r $(INSTALL_DIR)" + File.separator + "Indexes" + File.separator + fileEntry.getName());
                }
                tipqaViewSQLFile.write( "\n" + "PRINT ('Successfully Completed Creating Tables and Indexes');");
                tipqaViewSQLFile.newLine();
                tipqaViewSQLFile.write( "\n" + "PRINT ('Creating Views');");
                tipqaViewSQLFile.write("\n" + "go");
                File viewsFilePath = new File(sourcePath + File.separator + "Views");
                for (final File fileEntry : viewsFilePath.listFiles()) {
                    tipqaViewSQLFile.write("\n" + ":r $(INSTALL_DIR)" + File.separator + "Views" + File.separator + fileEntry.getName());
                }
                tipqaViewSQLFile.write( "\n" + "PRINT ('Successfully Completed Creating Views');");

            }
            tipqaViewSQLFile.close();
            return true;
        } catch (Exception e) {
            return false;
        }
    }

    private void validateInputFields() {
        String allFields[] = {
                getDatabaseType(),
                getInterfaceType(),
                getMrpVersion(),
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
        targetDirectoryChooser.setDisable(value);
        databaseTypeComboBox.setDisable(value);
        interfaceTypeComboBox.setDisable(value);
        mrpVersionComboBox.setDisable(value);
        exportSqlButton.setDisable(value);
        viewOwnerTextField.setDisable(value);
        tableOwnerTextField.setDisable(value);
        indexOwnerTextField.setDisable(value);
        indexTableSpaceTextField.setDisable(value);
        defaultViews.setDisable(value);
        customizeViews.setDisable(value);
        viewSelectionMethodGroupBox.setDisable(value);
        if(Enums.MRP_VERSION.DeltekCloudV8px.getValue().equals(getMrpVersion())){
            viewOwnerTextField.setDisable(true);
            tableOwnerTextField.setDisable(true);
            indexOwnerTextField.setDisable(true);
            indexTableSpaceTextField.setDisable(true);
            viewSelectionMethodGroupBox.setDisable(true);
        }
    }

    private String getSourceDirectory() {
        return Utils.getViewDataDirectory();
    }

    private String getTargetDirectory() {
        return StringUtils.toStringValue(this.targetDirectoryPathField.getText());
    }

    private String getViewOwner() {
        return StringUtils.toStringValue(this.viewOwnerTextField.getText());
    }

    private String getTableOwner() {
        return StringUtils.toStringValue(this.tableOwnerTextField.getText());
    }

    private String getIndexOwner() {
        return StringUtils.toStringValue(this.indexOwnerTextField.getText());
    }

    private String getIndexTableSpace() {
        return StringUtils.toStringValue(this.indexTableSpaceTextField.getText());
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
                    Enums.MRP_VERSION.V7p1p1p42.getValue(),
                    Enums.MRP_VERSION.V8px.getValue(),
                    Enums.MRP_VERSION.DeltekCloudV8px.getValue()
            };
            mrpVersionComboBox.setItems(FXCollections.observableArrayList(mrpVersions));
        } else if (Enums.INTERFACE_TYPE.ORACLE.equals(interfaceType)) {
            String mrpVersions[] = {
                    Enums.MRP_VERSION.R12.getValue(),
                    Enums.MRP_VERSION.R12p2p5.getValue()
            };
            mrpVersionComboBox.setItems(FXCollections.observableArrayList(mrpVersions));
        }
    }

    private void populateInputFields() {
        targetDirectoryPathField.setText("");

        String viewOwner = Utils.getAppdata("viewOwner");
        if (StringUtils.isNullorEmpty(viewOwner)) {
            viewOwnerTextField.setText("TIPQAVIEWPROFILE");
        } else {
            viewOwnerTextField.setText(viewOwner);
        }

        String tableOwner = Utils.getAppdata("tableOwner");
        if (StringUtils.isNullorEmpty(tableOwner)) {
            tableOwnerTextField.setText("TIPQATABLEPROFILE");
        } else {
            tableOwnerTextField.setText(tableOwner);
        }

        String indexOwner = Utils.getAppdata("indexOwner");
        if (StringUtils.isNullorEmpty(indexOwner)) {
            indexOwnerTextField.setText("TIPQAINDEXPROFILE");
        } else {
            indexOwnerTextField.setText(indexOwner);
        }

        String indexTableSpace = Utils.getAppdata("indexTableSpace");
        if (StringUtils.isNullorEmpty(indexTableSpace)) {
            indexTableSpaceTextField.setText("TIPQAINDEXTABLESPACE");
        } else {
            indexTableSpaceTextField.setText(indexTableSpace);
        }

        String databaseTypes[] = {Enums.DATABASE_TYPE.ORACLE.getValue(), Enums.DATABASE_TYPE.MSSQL.getValue()};
        databaseTypeComboBox.setItems(FXCollections.observableArrayList(databaseTypes));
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
        Image icon = new Image("/images/DeltekTip.png");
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
