// LINT_TAG C5D100B0628B49215990017D67BD0043D4040DCD50E74A9736685EE24A3F54FC
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package active.directory.demo;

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
 *
 * @author CSD5601
 */


public class ActiveDirectory {
    
    
     private static String[] userAttributes = {
        "manager","displayname","userPrincipalName", "distinguishedName","sn","givenname","canonicalName",
         "userAccountControl","accountExpires" };  
   
 
    private ActiveDirectory(){}
    
    /**  Used to authenticate a user given a username/password and domain name.
     */
     
    public static LdapContext getConnection(String user, String password, String domain) throws NamingException {
       
        Hashtable env = new Hashtable();
        env.put(Context.INITIAL_CONTEXT_FACTORY, "com.sun.jndi.ldap.LdapCtxFactory");
        env.put(Context.PROVIDER_URL, "LDAP://" + domain);
        env.put(Context.SECURITY_AUTHENTICATION, "simple");
        env.put(Context.SECURITY_PRINCIPAL, user + "@" + domain);
        env.put(Context.SECURITY_CREDENTIALS,  password);

        //InitialDirContext ctx = new InitialDirContext(env);
        
        return new InitialLdapContext(env,null);
    }
   
   
  //** getUser
  /** Used to check whether a username is valid.
   *  @param username A username to validate (e.g. "peter", "pankaj@tip.tiptech.com"
   */
    public static User getUser(String username, LdapContext context) {
        try{
            String domainName = null;
            if (username.contains("@")){
                username = username.substring(0, username.indexOf("@"));
                domainName = username.substring(username.indexOf("@")+1);
            }
            else if(username.contains("\\")){
                username = username.substring(0, username.indexOf("\\"));
                domainName = username.substring(username.indexOf("\\")+1);
            }
            else{
                // get the domain name
                String authenticatedUser = (String) context.getEnvironment().get(Context.SECURITY_PRINCIPAL);
                if (authenticatedUser.contains("@")){
                    domainName = authenticatedUser.substring(authenticatedUser.indexOf("@")+1);
                }
            }
 
            if (domainName!=null){
               
                // String principalName = username + "@" + domainName;
                SearchControls controls = new SearchControls();
                controls.setSearchScope(SUBTREE_SCOPE);
                controls.setReturningAttributes(userAttributes);
                
                String searchFilter = "(&(objectClass=user)(givenname=badri))";
                NamingEnumeration<SearchResult> answer = context.search(toDC(domainName), searchFilter, controls);
                if (answer.hasMore()) {
                    Attributes attr = answer.next().getAttributes();
                    Attribute user = attr.get("givenname");
                    
                    if (user!=null) { 
                        return new User(attr);
                    }
                }
            }
        }
        catch(NamingException e){
           // e.printStackTrace();
        }
        return null;
    }
 
 
  
  
 
  /** Returns a list of users in the domain.
   */
    public static User[] getUsers(LdapContext context) throws NamingException {
 
        java.util.ArrayList<User> users = new java.util.ArrayList<User>();
        String authenticatedUser = (String) context.getEnvironment().get(Context.SECURITY_PRINCIPAL);
        if (authenticatedUser.contains("@")){
            String domainName = authenticatedUser.substring(authenticatedUser.indexOf("@")+1);
            SearchControls controls = new SearchControls();
            controls.setSearchScope(SUBTREE_SCOPE);
            controls.setReturningAttributes(userAttributes);
         //   NamingEnumeration answer = context.search( toDC(domainName), "(objectClass=user)", controls);
         NamingEnumeration answer = context.search( toDC(domainName), "(objectClass=person)", controls);
            try{
                while(answer.hasMore()) {
                    Attributes attr = ((SearchResult) answer.next()).getAttributes();
                    Attribute user = attr.get("samAccountName");
                    if (user!=null){
                        users.add(new User(attr));
                    }
                }
            }
            catch(Exception e){
               e.printStackTrace();
            }
        }
        return users.toArray(new User[users.size()]);
    }
 
 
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
