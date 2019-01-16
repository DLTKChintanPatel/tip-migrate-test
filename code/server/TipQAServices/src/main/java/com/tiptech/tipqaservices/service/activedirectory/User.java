// LINT_TAG 6EE2401CCF3598A9F5E918143E00375288B5DDD118B98D0E70E3F52523B53A6B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service.activedirectory;

import javax.naming.directory.Attributes;

/**
 * User Class
 *
 * Used to represent a User in Active Directory
 *
 * @author Pakaj
 */
public class User {

    /**
     * The displayname is used for Employee Name storage.
     */
    private String displayname;
    /**
     * The manager is used for Manager Name storage.
     */
    private String manager;

    /**
     * constructor with parameter to Initializes the class properties.
     *
     * @param attributes
     * @throws NamingException
     */
    public User(Attributes attributes) throws javax.naming.NamingException {

        /**
         * attributes.get(String key) will get the attribute .
         *
         * @param attributes
         */
        manager = (String) attributes.get("manager").get();
        displayname = (String) attributes.get("displayname").get();

    }

    /**
     * showUserDetails() method is going to show the user details like employee
     * name and his manager name
     *
     */
    public void showUserDetails() {

        /**
         * Call spilt() method to find the manager name from received manager
         * string
         *
         */
        String[] managerInformation = manager.split("[=,]");
        System.out.println("Manager Name: " + managerInformation[1]);
        System.out.println("Employee Name: " + displayname);
    }
}
