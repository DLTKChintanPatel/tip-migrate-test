package com.tiptech.cleandbtool.controllers;

import com.jfoenix.controls.JFXButton;
import com.jfoenix.controls.JFXComboBox;

import java.net.URL;
import java.util.ResourceBundle;

import com.jfoenix.controls.JFXPasswordField;
import com.jfoenix.controls.JFXTextArea;
import com.jfoenix.controls.JFXTextField;
import com.tiptech.cleandbtool.entities.enums.Enums;
import com.tiptech.cleandbtool.utils.StringUtils;
import javafx.collections.FXCollections;
import javafx.fxml.FXML;
import javafx.fxml.FXMLLoader;
import javafx.fxml.Initializable;
import javafx.scene.Parent;
import javafx.scene.Scene;
import javafx.scene.control.Alert;
import javafx.scene.control.Label;
import javafx.scene.image.Image;
import javafx.stage.Modality;
import javafx.stage.Stage;

import static java.util.Objects.isNull;

public class ConnectToDatabaseController implements Initializable {

    @FXML
    private JFXComboBox databaseTypeComboBox;

    @FXML
    private JFXTextField connectionUrlField;

    @FXML
    private Label databaseSchemaNameLabel;

    @FXML
    private JFXTextField databaseNameField;

    @FXML
    private JFXTextField userNameField;

    @FXML
    private JFXPasswordField passwordField;

    @FXML
    private JFXTextArea testConnectionStatusField;

    @FXML
    private JFXButton cancelButton;

    public void start(Stage window) throws Exception {

        Parent root = FXMLLoader.load(
                getClass().getClassLoader().getResource("views/ConnectToDatabase.fxml"));
        Scene scene = new Scene(root);

        Stage newWindow = new Stage();
        newWindow.setScene(scene);
        newWindow.initModality(Modality.WINDOW_MODAL);
        newWindow.initOwner(window);

        newWindow.setTitle("Connect to a database");
        Image icon = new Image("/images/TIPQA.png");
        if (icon != null) {
            newWindow.getIcons().add(icon);
        }
        newWindow.show();
    }

    /**
     * Initializes the controller class.
     *
     * @param url
     * @param rb
     */
    @Override
    public void initialize(URL url, ResourceBundle rb) {
        String databaseTypes[] = {Enums.DATABASE_TYPE.ORACLE.getValue(), Enums.DATABASE_TYPE.MSSQL.getValue()};
        databaseTypeComboBox.setItems(FXCollections
                .observableArrayList(databaseTypes));
        databaseTypeComboBox.setValue(Enums.DATABASE_TYPE.ORACLE.getValue());
        this.databaseTypeChanged();
    }

    // Events
    @FXML
    public void clickOnCancelButton() {
        Stage stage = (Stage) cancelButton.getScene().getWindow();
        stage.close();
    }

    @FXML
    public void databaseTypeChanged() {
        String databaseType = getDatabaseType();
        if(Enums.DATABASE_TYPE.ORACLE.equals(databaseType)) {
            databaseSchemaNameLabel.setText(Enums.DATABASE_SCHEMA_LABEL.LABEL_FOR_ORACLE.getValue());
        } else if(Enums.DATABASE_TYPE.MSSQL.equals(databaseType)) {
            databaseSchemaNameLabel.setText(Enums.DATABASE_SCHEMA_LABEL.LABEL_FOR_MSSQL.getValue());
        }
    }

    @FXML
    public void clickOnTestConnection() {
        if (validateConnectionClicked()) {
            this.testConnectionStatusField.setText("Test Connection Clicked");
        }
    }


    @FXML
    public void clickOnSaveButton() {
        if (validateConnectionClicked()) {
            this.testConnectionStatusField.setText("Save Connection Clicked");
        }
    }

    public boolean validateConnectionClicked() {
        String nullField = "";
        if (StringUtils.isNullorEmpty((getConnectionUrl()))) {
            nullField = "Connection Url";
        } else if (StringUtils.isNullorEmpty(getDatabaseName())) {
            nullField = Enums.DATABASE_TYPE.ORACLE.equals(getDatabaseType()) ? "Schema Name" : "Database Name";
        } else if (StringUtils.isNullorEmpty(getUsername())) {
            nullField = "User Name";
        } else if (StringUtils.isNullorEmpty(getUsername())) {
            nullField = "Password";
        }

        if (StringUtils.isNullorEmpty(nullField)) {
            return true;
        } else  {
            Alert a = new Alert(Alert.AlertType.ERROR);
            a.setHeaderText(null);
            a.setContentText(nullField + " cannot be empty.");
            a.show();
            return false;
        }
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
}
