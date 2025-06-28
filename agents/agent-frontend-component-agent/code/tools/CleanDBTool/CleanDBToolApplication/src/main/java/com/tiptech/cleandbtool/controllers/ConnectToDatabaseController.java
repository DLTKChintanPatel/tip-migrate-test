package com.tiptech.cleandbtool.controllers;


import com.tiptech.cleandbtool.dto.ConnectionSettings;
import com.tiptech.cleandbtool.entities.Settings;
import com.tiptech.cleandbtool.entities.Settings.InputFieldPlaceHolders;
import com.tiptech.cleandbtool.entities.enums.Enums;
import com.tiptech.cleandbtool.repositories.DataConversionToolRepository;
import com.tiptech.cleandbtool.services.ConnectToDatabaseService;
import com.tiptech.cleandbtool.utils.StringUtils;
import com.tiptech.cleandbtool.views.uielements.DbMenu;
import javafx.collections.FXCollections;
import javafx.fxml.FXML;
import javafx.scene.Scene;
import javafx.scene.control.Button;
import javafx.scene.control.ComboBox;
import javafx.scene.control.Label;
import javafx.scene.control.PasswordField;
import javafx.scene.control.TextArea;
import javafx.scene.control.TextField;
import javafx.scene.control.Tooltip;
import javafx.scene.image.Image;
import javafx.scene.layout.Pane;
import javafx.stage.Modality;
import javafx.stage.Stage;

import java.util.ArrayList;
import java.util.List;

import static java.util.Objects.isNull;

public class ConnectToDatabaseController{
    private ComboBox databaseTypeComboBox;
    private TextField connectionUrlField;
    private Label databaseSchemaNameLabel;
    private TextField databaseNameField;
    private TextField userNameField;
    private PasswordField passwordField;
    private TextArea testConnectionStatusField;
    private Button cancelButton;
    private Button testConnectionButton;
    private Button saveButton;
    private Pane mainPane;
    private Label databaseTypeLabel;
    private Label connectionUrlLabel;
    private Label userNameLabel;
    private Label passwordLabel;
    private Tooltip connectionUrlToolTip;
    private Tooltip userNameToolTip;
    private Tooltip databaseNameToolTip;
    private Tooltip passwordFieldToolTip;
    private Tooltip testConnectionStatusFieldTooltip;
    private Stage newWindow;
    private DbMenu dbMenu;


    private ConnectToDatabaseService connectToDatabaseService;
    ConnectionSettings currentConnectionSettings;
    Double scaleValue;

    public ConnectToDatabaseController(ConnectionSettings connectionSettings, Stage primaryStage) {
        this.currentConnectionSettings = connectionSettings;
        initialize(primaryStage);
    }

    public void initUiElements() {
        this.scaleValue = Settings.SCALE_VALUE;

        mainPane = new Pane();
        mainPane.setPrefSize(600.0*scaleValue, 562.0*scaleValue);
        mainPane.setStyle("-fx-background-color: WHITE");

        databaseTypeLabel = new Label();
        databaseTypeLabel.setStyle("-fx-font-size: 13px;-fx-font-weight: bold;");
        databaseTypeLabel.setLayoutX(32.0*scaleValue);
        databaseTypeLabel.setLayoutY(42.0*scaleValue);
        databaseTypeLabel.setPrefSize(119.0*scaleValue,20.0*scaleValue);
        databaseTypeLabel.setText("Database Type");

        connectionUrlLabel = new Label();
        connectionUrlLabel.setStyle("-fx-font-size: 13px;-fx-font-weight: bold;");
        connectionUrlLabel.setLayoutX(32.0*scaleValue);
        connectionUrlLabel.setLayoutY(76.0*scaleValue);
        connectionUrlLabel.setPrefSize(119.0*scaleValue,20.0*scaleValue);
        connectionUrlLabel.setText("Connection Url");

        databaseSchemaNameLabel = new Label();
        databaseSchemaNameLabel.setStyle("-fx-font-size: 13px;-fx-font-weight: bold;");
        databaseSchemaNameLabel.setLayoutX(32.0*scaleValue);
        databaseSchemaNameLabel.setLayoutY(108.0*scaleValue);
        databaseSchemaNameLabel.setPrefSize(140.0*scaleValue,20.0*scaleValue);
        databaseSchemaNameLabel.setText("Database Name");

        userNameLabel = new Label();
        userNameLabel.setStyle("-fx-font-size: 13px;-fx-font-weight: bold;");
        userNameLabel.setLayoutX(32.0*scaleValue);
        userNameLabel.setLayoutY(140.0*scaleValue);
        userNameLabel.setPrefSize(119.0*scaleValue,20.0*scaleValue);
        userNameLabel.setText("User Name");

        passwordLabel = new Label();
        passwordLabel.setStyle("-fx-font-size: 13px;-fx-font-weight: bold;");
        passwordLabel.setLayoutX(32.0*scaleValue);
        passwordLabel.setLayoutY(173.0*scaleValue);
        passwordLabel.setPrefSize(119.0*scaleValue,20.0*scaleValue);
        passwordLabel.setText("Password");

        connectionUrlField = new TextField();
        connectionUrlField.setLayoutX(212.0*scaleValue);
        connectionUrlField.setLayoutY(73.0*scaleValue);
        connectionUrlField.setPrefSize(308.0*scaleValue,25.0*scaleValue);
        connectionUrlField.setTooltip(getToolTipForSpecificField(InputFieldPlaceHolders.CONNECTION_URL_ORACLE.getValue(), connectionUrlToolTip));

        databaseNameField = new TextField();
        databaseNameField.setLayoutX(212.0*scaleValue);
        databaseNameField.setLayoutY(105.0*scaleValue);
        databaseNameField.setPrefSize(308.0*scaleValue,25.0*scaleValue);
        databaseNameField.setTooltip(getToolTipForSpecificField(InputFieldPlaceHolders.DATABASE_NAME.getValue(), databaseNameToolTip));

        userNameField = new TextField();
        userNameField.setLayoutX(212.0*scaleValue);
        userNameField.setLayoutY(137.0*scaleValue);
        userNameField.setPrefSize(308.0*scaleValue,25.0*scaleValue);
        userNameField.setTooltip(getToolTipForSpecificField(InputFieldPlaceHolders.USERNAME.getValue(), userNameToolTip));

        passwordField = new PasswordField();
        passwordField.setLayoutX(212.0*scaleValue);
        passwordField.setLayoutY(172.0*scaleValue);
        passwordField.setPrefSize(308.0*scaleValue,25.0*scaleValue);
        passwordField.setTooltip(getToolTipForSpecificField(InputFieldPlaceHolders.DATABASE_PASSWORD.getValue(), passwordFieldToolTip));

        databaseTypeComboBox = new ComboBox();
        databaseTypeComboBox.setLayoutX(212.0*scaleValue);
        databaseTypeComboBox.setLayoutY(39.0*scaleValue);
        databaseTypeComboBox.setPrefSize(308.0*scaleValue,25.0*scaleValue);
        databaseTypeComboBox.setOnAction(event -> databaseTypeChanged());

        testConnectionButton = new Button();
        testConnectionButton.setStyle("-fx-background-color: #0288D1;-fx-text-fill: WHITE;-fx-font-size: 12px;");
        testConnectionButton.setLayoutX(32.0*scaleValue);
        testConnectionButton.setLayoutY(248.0*scaleValue);
        testConnectionButton.setText("Test Connection");
        testConnectionButton.setPrefSize(140.0*scaleValue,40.0*scaleValue);
        testConnectionButton.setOnAction(event -> clickOnTestConnection());

        cancelButton = new Button();
        cancelButton.setStyle("-fx-background-color: #0288D1;-fx-text-fill: WHITE;");
        cancelButton.setLayoutX(309.0*scaleValue);
        cancelButton.setLayoutY(477.0*scaleValue);
        cancelButton.setText("Cancel");
        cancelButton.setPrefSize(84.0*scaleValue,40.0*scaleValue);
        cancelButton.setOnAction(event -> clickOnCancelButton());

        saveButton = new Button();
        saveButton.setStyle("-fx-background-color: #0288D1;-fx-text-fill: WHITE;");
        saveButton.setLayoutX(206.0*scaleValue);
        saveButton.setLayoutY(477.0*scaleValue);
        saveButton.setText("Save");
        saveButton.setPrefSize(84.0*scaleValue,40.0*scaleValue);
        saveButton.setOnAction(event -> clickOnSaveButton());

        testConnectionStatusField = new TextArea();
        testConnectionStatusField.setLayoutX(212.0*scaleValue);
        testConnectionStatusField.setLayoutY(248.0*scaleValue);
        testConnectionStatusField.setPrefSize(308.0*scaleValue,206.0*scaleValue);
        testConnectionStatusField.setEditable(false);
        testConnectionStatusField.setWrapText(true);
        testConnectionStatusField.setStyle("-fx-focus-color: transparent;");

        mainPane.getChildren().addAll(databaseTypeLabel, connectionUrlLabel, databaseSchemaNameLabel, userNameLabel,
                passwordLabel, databaseTypeComboBox, connectionUrlField, databaseNameField, userNameField, passwordField,
                testConnectionButton, saveButton, cancelButton, testConnectionStatusField);
    }

    public void initialize(Stage primaryStage) {
        initUiElements();
        String databaseTypes[] = {Enums.DATABASE_TYPE.ORACLE.getValue(), Enums.DATABASE_TYPE.MSSQL.getValue()};
        databaseTypeComboBox.setItems(FXCollections
                .observableArrayList(databaseTypes));
        databaseTypeComboBox.setValue(Enums.DATABASE_TYPE.ORACLE.getValue());
        databaseTypeChanged();
        connectToDatabaseService = new ConnectToDatabaseService();
        populateFields();
        Scene scene = new Scene(mainPane);
        newWindow = new Stage();
        newWindow.setScene(scene);
        newWindow.initOwner(primaryStage);
        newWindow.initModality(Modality.WINDOW_MODAL);
        newWindow.setTitle("Connect to a database");
        Image icon = new Image("/images/DeltekTip.png");
        if (icon != null) {
            newWindow.getIcons().add(icon);
        }
    }

    public void start(DbMenu dbMenu) {
        newWindow.show();
        populateFields();
        this.dbMenu = dbMenu;
    }

    public void clickOnCancelButton() {
        Stage stage = (Stage) cancelButton.getScene().getWindow();
        stage.close();
    }

    public void databaseTypeChanged() {
        String databaseType = getDatabaseType();
        if(Enums.DATABASE_TYPE.ORACLE.equals(databaseType)) {
            databaseSchemaNameLabel.setText(Enums.DATABASE_SCHEMA_LABEL.LABEL_FOR_ORACLE.getValue());
            connectionUrlField.setTooltip(getToolTipForSpecificField(InputFieldPlaceHolders.CONNECTION_URL_ORACLE.getValue()
                    , connectionUrlToolTip));
        } else if(Enums.DATABASE_TYPE.MSSQL.equals(databaseType)) {
            databaseSchemaNameLabel.setText(Enums.DATABASE_SCHEMA_LABEL.LABEL_FOR_MSSQL.getValue());
            connectionUrlField.setTooltip(getToolTipForSpecificField(InputFieldPlaceHolders.CONNECTION_URL_MSSQL.getValue()
                    , connectionUrlToolTip));
        }

        connectionUrlField.setText("");
        databaseNameField.setText("");
        userNameField.setText("");
        passwordField.setText("");
        testConnectionStatusField.setText("");
    }

    @FXML
    public void clickOnTestConnection() {
        testConnectionStatusField.setText("");
        ConnectionSettings connectionSettings = new ConnectionSettings(getConnectionUrl(), getUsername(),
                        getPassword(), getDatabaseName(), getDatabaseType());
        String testConnectionMessage = connectToDatabaseService.testConnection(connectionSettings);
        testConnectionStatusField.setText(testConnectionMessage);
    }


    @FXML
    public void clickOnSaveButton() {
        testConnectionStatusField.setText("");
        ConnectionSettings connectionSettings = new ConnectionSettings(getConnectionUrl(), getUsername(),
                getPassword(), getDatabaseName(), getDatabaseType());
        String saveConnectionMessage = connectToDatabaseService.saveConnection(connectionSettings);
        if ("Connection saved successfully.".equals(saveConnectionMessage)) {
            this.currentConnectionSettings = connectionSettings;
            this.dbMenu.setGraphic(new Label("Database - " + this.currentConnectionSettings.getDatabaseName()));
            Stage stage = (Stage) saveButton.getScene().getWindow();
            stage.close();
        }
        testConnectionStatusField.setText(saveConnectionMessage);
        setBusinessUnitListInBuCombobox();
    }

    // Getters
    private String getDatabaseType() {
        return StringUtils.toStringValue(this.databaseTypeComboBox.getValue());
    }
    private String getConnectionUrl() {
        return StringUtils.toStringValue(this.connectionUrlField.getText());
    }
    private String getDatabaseName() {
        return StringUtils.toStringValue(this.databaseNameField.getText());
    }
    private String getUsername() {
        return StringUtils.toStringValue(this.userNameField.getText());
    }
    private String getPassword() {
        return StringUtils.toStringValue(this.passwordField.getText());
    }
    public ConnectionSettings getCurrentConnectionSettings() {
        return currentConnectionSettings;
    }

    public void populateFields() {
        if (!isNull(currentConnectionSettings)) {
            if(Enums.DATABASE_TYPE.ORACLE.equals(currentConnectionSettings.getDatabaseType())) {
                databaseSchemaNameLabel.setText(Enums.DATABASE_SCHEMA_LABEL.LABEL_FOR_ORACLE.getValue());
            } else if(Enums.DATABASE_TYPE.MSSQL.equals(currentConnectionSettings.getDatabaseType())) {
                databaseSchemaNameLabel.setText(Enums.DATABASE_SCHEMA_LABEL.LABEL_FOR_MSSQL.getValue());
            }

            databaseTypeComboBox.setValue(currentConnectionSettings.getDatabaseType());
            databaseNameField.setText(currentConnectionSettings.getDatabaseName());
            userNameField.setText(currentConnectionSettings.getUserName());
            passwordField.setText(currentConnectionSettings.getPassword());
            connectionUrlField.setText(currentConnectionSettings.getConnectionUrl());
            testConnectionStatusField.setText("");
        }
    }

    private Tooltip getToolTipForSpecificField(String value, Tooltip tooltip) {
        tooltip = new Tooltip();
        tooltip.setText(value);
        return tooltip;
    }

    private void setBusinessUnitListInBuCombobox() {
        Settings.businessUnitListInSavedDB.clear();
        Settings.businessUnitListInSavedDB.addAll(FXCollections.observableList(getBusinessUnitList()));
    }

    private List<String> getBusinessUnitList() {
        DataConversionToolRepository dataConversionToolRepository = new DataConversionToolRepository();
        try {
            return dataConversionToolRepository.getBusinessUnitList();
        } catch (Exception ex) {
            System.out.println(ex);
        }
        return new ArrayList<>();
    }
}
