package com.tiptech.cleandbtool.views.uielements;

import javafx.geometry.Insets;
import javafx.scene.Scene;
import javafx.scene.control.*;
import javafx.scene.layout.AnchorPane;
import javafx.scene.layout.BorderPane;
import javafx.scene.text.Font;

import java.util.List;

public class HeaderTabPane extends TabPane {

    public HeaderTabPane(double prfeWidth, double scaleValue) {
        List<Tab> tabList = HeaderTabs.getHeaderTabs();
        this.getTabs().addAll(tabList);
        this.setPrefWidth(prfeWidth);
        AnchorPane.setTopAnchor(this, 30.0*scaleValue);
    }
}
