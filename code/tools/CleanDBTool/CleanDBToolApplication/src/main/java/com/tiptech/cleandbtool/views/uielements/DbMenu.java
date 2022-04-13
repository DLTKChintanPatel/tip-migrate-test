package com.tiptech.cleandbtool.views.uielements;

import javafx.scene.control.Menu;

public class DbMenu extends Menu {
    public DbMenu() {
        this.setMnemonicParsing(false);
        this.setText("Database - <DATABASE NAME>");
    }
}
