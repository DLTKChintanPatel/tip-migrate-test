// LINT_TAG 69ABC788D1EE9919F02FBD18998E909F283EA4E0A7599974ED71035FD626F624
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service.activedirectory;

import javax.naming.ldap.LdapContext;

/**
 * DriverClass class Has public static void main(String[] args) method. Run this
 * class to get the user information. Get the connection and validate the user
 * as well.
 *
 * @author Pankaj
 */
public class DriverClass {

    public static void main(String[] args) {

        String userName ="pankaj";
        String password ="Contractor123&";
        String domainName ="tip.tiptech.com";
        try {
            /**
             * getConnection(String userName,String password,String domainName)
             * method present in ActiveDirectory class, to get the connection
             * with the Active Directory and validate the user as well.For that
             * we have to pass parameters userName,password and domainName. Will
             * get the Initialized LdapContext object, having the user
             * information.
             */
            LdapContext ctx = ActiveDirectory.getConnection(userName, password, domainName);

            /**
             * getUser(String userName,LdapContext ctx) method present in
             * ActiveDirectory class, to get the User information Will get the
             * User object, having the user information.
             */
            User user = ActiveDirectory.getUser("pankaj", ctx);

            //showUserDetials() method present in User class, to show the user details.
            user.showUserDetails();

            ctx.close();
        } catch (Exception e) {
            //Failed to authenticate user!
            e.printStackTrace();
        }
    }
}
