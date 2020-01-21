package com.tiptech.dbupdaterapplication;

import java.awt.event.FocusEvent;
import java.awt.event.FocusAdapter;
import java.awt.Color;
import javax.swing.JPasswordField;
import javax.swing.JTextField;

public class PlaceHolder {
    JTextField jTextField;
    JPasswordField passwordField;
    Color colorHolder;
    Color colorSimple;
    String placeHolderText;
    
    public Color getColorHolder() {
        return this.colorHolder;
    }
    
    public void setColorHolder(Color colorHolder) {
        this.colorHolder = colorHolder;
    }
    
    public Color getColorSimple() {
        return this.colorSimple;
    }
    
    public void setColorSimple(Color colorSimple) {
        this.colorSimple = colorSimple;
    }
    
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
    
    public PlaceHolder(JTextField campoSimple, String text) {
        this.initialize();
        this.jTextField = campoSimple;
        this.placeHolderText = text;
        campoSimple.addFocusListener(new FocusAdapter() {
            @Override
            public void focusLost(FocusEvent evt) {
                PlaceHolder.this.updatePlaceHolderOnFocusLost(campoSimple, placeHolderText, campoSimple.getText().trim().length());
            }
        });
        campoSimple.addFocusListener(new FocusAdapter() {
            @Override
            public void focusGained(FocusEvent evt) {
                PlaceHolder.this.updatePlaceHolderOnFocusGain(campoSimple, placeHolderText);
            }
        });
        this.updatePlaceHolderOnFocusLost(campoSimple, placeHolderText, campoSimple.getText().trim().length());
    }
    
    public PlaceHolder(JPasswordField passwordField, String text) {
        this.initialize();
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
    
    public void initialize() {
        this.colorHolder = Color.LIGHT_GRAY;
        this.colorSimple = Color.BLACK;
    }
    
    public void updatePlaceHolderOnFocusLost(JTextField inputField, String phText, int len) {
        if (len == 0) {
            inputField.setText(phText);
            inputField.setForeground(this.colorHolder);
        }
    }
    
    public void updatePlaceHolderOnFocusLost(JPasswordField inputField, String phText, int len) {
        if (len == 0) {
            inputField.setText(phText);
            inputField.setEchoChar((char) 0);
            inputField.setForeground(this.colorHolder);
        }
    }
    
    public void updatePlaceHolderOnFocusGain(JTextField inputField, String phText) {
        if (inputField.getText().equals(phText)) {
            inputField.setText("");
            inputField.setForeground(this.colorSimple);
        } else {
            inputField.setForeground(this.colorSimple);
        }
    }
    
    public void updatePlaceHolderOnFocusGain(JPasswordField inputField, String phText) {
        inputField.setEchoChar('●');
        if (String.valueOf(passwordField.getPassword()).equals(phText)) {
            inputField.setText("");
            inputField.setForeground(this.colorSimple);
        } else {
            inputField.setForeground(this.colorSimple);
        }
    }
}