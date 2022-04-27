package com.tiptech.cleandbtool.views.uielements;

import javafx.scene.control.*;
import javafx.scene.layout.AnchorPane;

import java.util.List;

public class HeaderTabPane extends TabPane {

    public HeaderTabPane(double prfeWidth, double scaleValue) {
        List<Tab> tabList = HeaderTabs.getHeaderTabs();
        this.setTabClosingPolicy(TabClosingPolicy.UNAVAILABLE);
        this.getTabs().addAll(tabList);
        this.setPrefWidth(prfeWidth);
        AnchorPane.setTopAnchor(this, 30.0*scaleValue);
    }
}
