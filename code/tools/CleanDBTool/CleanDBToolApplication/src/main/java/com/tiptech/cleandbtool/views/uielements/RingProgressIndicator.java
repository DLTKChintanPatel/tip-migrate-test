// LINT_TAG 830C4A1143E99F9151EEC9A6A95E15DEAF0B7D85D2CFC8D43BB1AA67F857428E
package com.tiptech.cleandbtool.views.uielements;

import javafx.scene.control.Skin;


public class RingProgressIndicator extends ProgressCircleIndicator {
    public RingProgressIndicator() {
        this.getStylesheets().add(RingProgressIndicator.class.getClassLoader().getResource("styles/ringprogress.css").toExternalForm());
        this.getStyleClass().add("ringindicator");
    }

    @Override
    protected Skin<?> createDefaultSkin() {
        return new RingProgressIndicatorSkin(this);
    }
}
