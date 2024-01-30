package com.tiptech.dbupdaterapplication;

import java.awt.event.FocusEvent;
import java.awt.event.FocusAdapter;
import java.awt.Color;
import javax.swing.JPasswordField;
import javax.swing.JTextField;

public class PlaceHolder {
    JTextField jTextField;
    JPasswordField passwordField;
    String placeHolderText;
    
    public String getPlaceHolderText() {
        return this.placeHolderText;
    }

    public JTextField getjTextField() {
        return jTextField;
    }

    public void setjTextField(JTextField jTextField) {
        this.jTextField = jTextField;
    }

    public JPasswordField getPasswordField() {
        return passwordField;
    }

    public void setPasswordField(JPasswordField passwordField) {
        this.passwordField = passwordField;
    }
    
    public void setPlaceHolderText(String placeHolderText) {
        this.placeHolderText = placeHolderText;
    }
    
    public PlaceHolder(JTextField inputField, String text) {
        this.jTextField = inputField;
        this.placeHolderText = text;
        inputField.addFocusListener(new FocusAdapter() {
            @Override
            public void focusLost(FocusEvent evt) {
                PlaceHolder.this.updatePlaceHolderOnFocusLost(inputField, placeHolderText, inputField.getText().trim().length());
            }
        });
        inputField.addFocusListener(new FocusAdapter() {
            @Override
            public void focusGained(FocusEvent evt) {
                PlaceHolder.this.updatePlaceHolderOnFocusGain(inputField, placeHolderText);
            }
        });
        this.updatePlaceHolderOnFocusLost(inputField, placeHolderText, inputField.getText().trim().length());
    }
    
    public PlaceHolder(JPasswordField passwordField, String text) {
        this.passwordField = passwordField;
        this.placeHolderText = text;
        passwordField.addFocusListener(new FocusAdapter() {
            @Override
            public void focusLost(FocusEvent evt) {
                PlaceHolder.this.updatePlaceHolderOnFocusLost(passwordField, placeHolderText, String.valueOf(passwordField.getPassword()).trim().length());
            }
        });
        passwordField.addFocusListener(new FocusAdapter() {
            @Override
            public void focusGained(FocusEvent evt) {
                PlaceHolder.this.updatePlaceHolderOnFocusGain(passwordField, placeHolderText);
            }
        });
        this.updatePlaceHolderOnFocusLost(passwordField, placeHolderText, String.valueOf(passwordField.getPassword()).trim().length());
    }
    
    public void updatePlaceHolderOnFocusLost(JTextField inputField, String phText, int len) {
        if (len == 0) {
            inputField.setText(phText);
            inputField.setForeground(Color.LIGHT_GRAY);
        }
    }
    
    public void updatePlaceHolderOnFocusLost(JPasswordField inputField, String phText, int len) {
        if (len == 0) {
            inputField.setText(phText);
            inputField.setEchoChar((char) 0);
            inputField.setForeground(Color.LIGHT_GRAY);
        }
    }
    
    public void updatePlaceHolderOnFocusGain(JTextField inputField, String phText) {
        if (inputField.getForeground().equals(Color.LIGHT_GRAY)) {
            inputField.setText("");
            inputField.setForeground(Color.BLACK);
        } else {
            inputField.setForeground(Color.BLACK);
        }
    }
    
    public void updatePlaceHolderOnFocusGain(JPasswordField inputField, String phText) {
        inputField.setEchoChar('●');
        if (inputField.getForeground().equals(Color.LIGHT_GRAY)) {
            inputField.setText("");
            inputField.setForeground(Color.BLACK);
        } else {
            inputField.setForeground(Color.BLACK);
        }
    }
}