package com.tiptech.cleandbtool.utils;

public abstract class SwingWorker extends javax.swing.SwingWorker {
    public void publish(int progress) {
        super.publish(progress);
    }

    public void publish(double progress) {
        super.publish(progress);
    }
}