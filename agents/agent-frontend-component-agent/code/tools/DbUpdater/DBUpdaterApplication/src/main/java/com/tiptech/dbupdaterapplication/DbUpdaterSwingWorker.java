package com.tiptech.dbupdaterapplication;

import javax.swing.SwingWorker;

abstract class DbUpdaterSwingWorker extends SwingWorker {
    public void publish(int progress) {
        super.publish(progress);
    }
}