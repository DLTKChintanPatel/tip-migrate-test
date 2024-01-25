package com.tiptech.cleandbtool.views.uielements;

import com.tiptech.cleandbtool.controllers.ConnectToDatabaseController;
import com.tiptech.cleandbtool.services.ConnectToDatabaseService;
import javafx.scene.control.MenuBar;
import javafx.scene.control.MenuItem;
import javafx.scene.layout.AnchorPane;
import javafx.stage.Stage;

public class MainMenuBar extends MenuBar {
    private MenuItem editConnectionMenuItem;
    private ConnectToDatabaseController connectToDatabaseController;

    public MainMenuBar(double scaleValue) {
        this.setPrefSize(820.0*scaleValue, 30.0*scaleValue);
        AnchorPane.setRightAnchor(this, 80.0*scaleValue);
        DbMenu dbMenu = new DbMenu();
        editConnectionMenuItem = dbMenu.getEditConnectionMenuItem();
        editConnectionMenuItem.setOnAction(event -> editConnectionClicked(dbMenu));
        this.getMenus().add(dbMenu);
    }

    private void editConnectionClicked(DbMenu dbMenu) {
        Stage stage = (Stage) this.getScene().getWindow();
        ConnectToDatabaseService connectToDatabaseService = new ConnectToDatabaseService();
        if (connectToDatabaseController == null) {
            connectToDatabaseController = new ConnectToDatabaseController(connectToDatabaseService.checkConnection(), stage);
        }
        connectToDatabaseController.start(dbMenu);
    }
}
