// LINT_TAG 721FF6B1AAA259F74FF4F6E3F2A99D3066A1CD0D3B24521C668E5D5B737F4715
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service.activedirectory;

import java.util.Hashtable;
import javax.naming.Context;
import javax.naming.NamingEnumeration;
import javax.naming.NamingException;
import javax.naming.directory.Attribute;
import javax.naming.directory.Attributes;
import javax.naming.directory.SearchControls;
import static javax.naming.directory.SearchControls.SUBTREE_SCOPE;
import javax.naming.directory.SearchResult;
import javax.naming.ldap.InitialLdapContext;
import javax.naming.ldap.LdapContext;

/**
 * ActiveDirectory class Provides static methods to authenticate users
 *
 * @author Pankaj
 */
public class ActiveDirectory {

   //The attributes mentioned in array below are the ones that will be retrieved
    private static String[] userAttributes = {
        "manager", "displayname", "userPrincipalName", "distinguishedName", "sn", "givenname", "canonicalName",
        "userAccountControl", "accountExpires"};

    private ActiveDirectory() {
    }

    /**
     * Used to authenticate a user given a username/password and domain name.
     *
     * @param domain search base, e.g. "dc=moa,dc=gr,dc=ccc";
     * @param user Username to connect to AD server
     * @param password Password to connect to AD server
     * @throws NamingException
     * @return return the initialized LdapContext object
     */
    public static LdapContext getConnection(String userName, String password, String domain) throws NamingException {

        //Specify environment property
        Hashtable env = new Hashtable();
        env.put(Context.INITIAL_CONTEXT_FACTORY, "com.sun.jndi.ldap.LdapCtxFactory");
        env.put(Context.PROVIDER_URL, "LDAP://" + domain);
        env.put(Context.SECURITY_AUTHENTICATION, "simple");
        env.put(Context.SECURITY_PRINCIPAL, userName + "@" + domain);
        env.put(Context.SECURITY_CREDENTIALS, password);

        //Create the initial directory context
        return new InitialLdapContext(env, null);
    }

    /**
     * getUser and Validate the user
     *
     * @param username A username to validate (e.g.
     * "pankaj","pankaj@tip.tiptech.com")
     * @param context Fetch the user information and return user object
     */
    public static User getUser(String username, LdapContext context) {
        try {
            String domainName = null;
            if (username.contains("@")) {
                //To get the username which ends before "@"
                username = username.substring(0, username.indexOf("@"));
                //To get the domain name which starts after "@"
                domainName = username.substring(username.indexOf("@") + 1);
            } else if (username.contains("\\")) {
                username = username.substring(0, username.indexOf("\\"));
                domainName = username.substring(username.indexOf("\\") + 1);
            } else {
                // get the domain name
                String authenticatedUser = (String) context.getEnvironment().get(Context.SECURITY_PRINCIPAL);
                if (authenticatedUser.contains("@")) {
                    domainName = authenticatedUser.substring(authenticatedUser.indexOf("@") + 1);
                }
            }

            if (domainName != null) {
                // Create the search controls
                SearchControls controls = new SearchControls();
                // Specify the search scope
                controls.setSearchScope(SUBTREE_SCOPE);
                // Specify the returning attributes
                controls.setReturningAttributes(userAttributes);
                //Specigy the search filter
                String searchFilter = "(&(objectClass=user)(givenname=badri))";
                //Search for objects in the domainName using the filter
                NamingEnumeration<SearchResult> answer = context.search(toDC(domainName), searchFilter, controls);
                //Check more elements
                if (answer.hasMore()) {
                    //get next element 
                    Attributes attr = answer.next().getAttributes();
                    //Check user
                    Attribute user = attr.get("givenname");

                    if (user != null) {
                        return new User(attr);
                    }
                }
            }
        } catch (NamingException e) {
            e.printStackTrace();
        }
        return null;
    }

    /**
     * Returns a list of users in the domain.
     */
    public static User[] getUsers(LdapContext context) throws NamingException {
        // To get the list of users
        java.util.ArrayList<User> users = new java.util.ArrayList<User>();
        String authenticatedUser = (String) context.getEnvironment().get(Context.SECURITY_PRINCIPAL);
        if (authenticatedUser.contains("@")) {
            String domainName = authenticatedUser.substring(authenticatedUser.indexOf("@") + 1);
            SearchControls controls = new SearchControls();
            controls.setSearchScope(SUBTREE_SCOPE);
            controls.setReturningAttributes(userAttributes);
            //   NamingEnumeration answer = context.search( toDC(domainName), "(objectClass=user)", controls);
            NamingEnumeration answer = context.search(toDC(domainName), "(objectClass=person)", controls);
            try {
                while (answer.hasMore()) {
                    Attributes attr = ((SearchResult) answer.next()).getAttributes();
                    Attribute user = attr.get("samAccountName");
                    if (user != null) {
                        users.add(new User(attr));
                    }
                }
            } catch (Exception e) {
                e.printStackTrace();
            }
        }
        return users.toArray(new User[users.size()]);
    }

    /**
     * toDC(String domainName) method is going to split the domainName which
     * is given by user and creates the domain controller. example "DC=example",
     * "DC=com"
     */
    private static String toDC(String domainName) {
        String[] dcParts = domainName.split("\\.");
        String domainSearch = "";
        for (String dcPart : dcParts) {
            domainSearch += "DC=" + dcPart + ",";
        }
        domainSearch = domainSearch.substring(0, domainSearch.length() - 1);
        return domainSearch;
    }
}
