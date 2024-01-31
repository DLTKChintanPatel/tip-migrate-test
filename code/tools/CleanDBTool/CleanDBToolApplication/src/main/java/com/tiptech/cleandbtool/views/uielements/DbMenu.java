package com.tiptech.cleandbtool.views.uielements;

import com.tiptech.cleandbtool.dto.ConnectionSettings;
import com.tiptech.cleandbtool.services.ConnectToDatabaseService;
import javafx.scene.control.Label;
import javafx.scene.control.Menu;
import javafx.scene.control.MenuItem;

public class DbMenu extends Menu {
    private MenuItem editConnectionMenuItem;

    public DbMenu() {
        this.setMnemonicParsing(false);
        ConnectToDatabaseService connectToDatabaseService = new ConnectToDatabaseService();
        this.setGraphic(new Label(getDatabaseMenuName(connectToDatabaseService)));
        editConnectionMenuItem = new MenuItem();
        editConnectionMenuItem.setMnemonicParsing(false);
        editConnectionMenuItem.setText("Edit Connection");
        this.getItems().add(editConnectionMenuItem);
    }

    private String getDatabaseMenuName(ConnectToDatabaseService connectToDatabaseService) {
        String dbMenuName = "Database - <DATABASE NAME>";
        ConnectionSettings connectionSettings = connectToDatabaseService.checkConnection();

        if (connectionSettings != null) {
            dbMenuName = "Database - " + connectionSettings.getDatabaseName();
        }
        System.out.println(dbMenuName);
        return dbMenuName;
    }

    public MenuItem getEditConnectionMenuItem() {
        return editConnectionMenuItem;
    }
}
