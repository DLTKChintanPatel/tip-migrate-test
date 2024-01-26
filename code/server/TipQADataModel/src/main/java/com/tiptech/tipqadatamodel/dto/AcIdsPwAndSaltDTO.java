/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Paul
 */
public class AcIdsPwAndSaltDTO {

    private String passwd;
    private String passwdSalt;

    public AcIdsPwAndSaltDTO () {
    }

    public String getPasswd () {
        return passwd;
    }

    public void setPasswd ( String passwd ) {
        this.passwd = passwd;
    }

    public String getPasswdSalt () {
        return passwdSalt;
    }

    public void setPasswdSalt ( String passwdSalt ) {
        this.passwdSalt = passwdSalt;
    }

}
