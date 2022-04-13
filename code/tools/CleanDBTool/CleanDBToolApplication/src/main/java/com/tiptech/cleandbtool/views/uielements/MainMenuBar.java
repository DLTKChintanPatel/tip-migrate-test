package com.tiptech.cleandbtool.views.uielements;

import com.tiptech.cleandbtool.controllers.ConnectToDatabaseController;
import com.tiptech.cleandbtool.services.ConnectToDatabaseService;
import javafx.event.ActionEvent;
import javafx.scene.Node;
import javafx.scene.control.Menu;
import javafx.scene.control.MenuBar;
import javafx.scene.control.MenuItem;
import javafx.scene.layout.AnchorPane;
import javafx.stage.Stage;

public class MainMenuBar extends MenuBar {
    private EditConnectionMenuItem editConnectionMenuItem;
    private DbMenu dbMenu;
    private ConnectToDatabaseController connectToDatabaseController;
    private ConnectToDatabaseService connectToDatabaseService;

    public MainMenuBar(double scaleValue) {
        this.setPrefSize(820.0*scaleValue, 30.0*scaleValue);
        AnchorPane.setRightAnchor(this, 80.0*scaleValue);
        dbMenu = new DbMenu();
        editConnectionMenuItem = new EditConnectionMenuItem();
        editConnectionMenuItem.setOnAction(event -> editConnectionClicked());
        dbMenu.getItems().add(editConnectionMenuItem);
        this.getMenus().add(dbMenu);
    }

    private void editConnectionClicked() {
        Stage stage = (Stage) this.getScene().getWindow();
        connectToDatabaseService = new ConnectToDatabaseService();
        if (connectToDatabaseController == null) {
            connectToDatabaseController = new ConnectToDatabaseController(connectToDatabaseService.checkConnection(), stage);
        }
        connectToDatabaseController.start();
    }
}
