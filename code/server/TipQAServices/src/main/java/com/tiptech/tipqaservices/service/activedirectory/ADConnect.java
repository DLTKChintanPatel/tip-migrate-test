// LINT_TAG D5B00EBCE7F2882995BA9645939197D4091B20FC093D5609584D2DD4DCE6F155
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package adconnect;

import java.util.Hashtable;
import javax.naming.Context;
import javax.naming.NamingEnumeration;
import javax.naming.NamingException;
import javax.naming.directory.Attributes;
import javax.naming.directory.SearchControls;
import javax.naming.directory.SearchResult;
import javax.naming.ldap.InitialLdapContext;
import javax.naming.ldap.LdapContext;


/**
 *
 * @author CSD5601
 */
public class ADConnect {

  

    public static void authenticate(String user,String securityToken,String domain){
        
    try{      
        Hashtable env = new Hashtable();
        env.put(Context.INITIAL_CONTEXT_FACTORY, "com.sun.jndi.ldap.LdapCtxFactory");
        env.put(Context.PROVIDER_URL, "LDAP://" + domain);
        env.put(Context.SECURITY_AUTHENTICATION, "simple");
        env.put(Context.SECURITY_PRINCIPAL, user + "@" + domain);
        env.put(Context.SECURITY_CREDENTIALS, securityToken);
        env.put(Context.REFERRAL, "ignore");
        env.put("java.naming.ldap.attributes.binary", "tokenGroups objectSid objectGUID");
        env.put("com.sun.jndi.ldap.read.timeout", "300000");
        
        
        InitialLdapContext ctx = new InitialLdapContext(env,null);    
     
        String[] dcParts = domain.split("\\.");
        String domainSearch = "";
        for (String dcPart : dcParts) {
            domainSearch += "DC=" + dcPart + ",";
        }
        domainSearch = domainSearch.substring(0, domainSearch.length() - 1);
        
        ADConnect.printUserBasicAttributes(user, ctx,domainSearch);
       
        
    }catch(Exception e){
         e.printStackTrace();
     }
       
    }
    
     private static void printUserBasicAttributes(String username, LdapContext ctx,String domainSearch) {
        try {
            if(username != null) {
                //
            }
 
    SearchControls constraints = new SearchControls();
    constraints.setSearchScope(SearchControls.SUBTREE_SCOPE);
    //The attributes mentioned in array below are the ones that will be retrieved
    String[] attrIDs = {"manager","displayname","userPrincipalName", "distinguishedName","sn","givenname","canonicalName","userAccountControl","accountExpires"};
   //  String[] attrIDs = {"sn","givenname","tokenGroups","objectClass","objectCategory","member","memberOf","description","objectGUID","objectSid","distinguishedName","cn","userPrincipalName","mail","groupType","sAMAccountType","userAccountControl"};
    constraints.setReturningAttributes(attrIDs);
    String filter = "(&(objectClass=user)(givenname=badri))";
    //String searchFilter = "(objectClass=organizationalPerson)";
    //String searchFilter = "(objectClass=user)";
   // String filter1 = "(&(samAccountName=pankaj)(cn=*))";
    
    NamingEnumeration answer = ctx.search(domainSearch,filter , constraints);
    
    //System.out.print(answer.);
 
    if (answer.hasMore()) { 
    Attributes attrs = ((SearchResult) answer.next()).getAttributes();
   
    String managerInfo= (String)attrs.get("manager").get();   
    String[] managerInformation=managerInfo.split("[=,]");
    System.out.println("Manager Name: "+managerInformation[1]);
    String UserName= (String)attrs.get("displayname").get();
    System.out.println("Employee Name: "+UserName);
   
   
   // System.out.println(attrs.get("distinguishedName"));
   // System.out.println(attrs.get("givenname"));
    //System.out.println(attrs.get("sn"));
  //  System.out.println(attrs.get("canonicalName"));
  //  System.out.println(attrs.get("userAccountControl"));
  //  System.out.println(attrs.get("displayname"));
   // System.out.println(attrs.get("manager"));
  //  System.out.println(attrs.get("userPrincipalName"));
  
   
    
    
          

        } else{
                 throw new Exception("Invalid User");
                }                    
    }catch (Exception ex) {
        ex.printStackTrace();
    }
}
         
    public static void main(String[] args) throws NamingException{
        
       
       ADConnect.authenticate("pankaj", "Contractor123&", "tip.tiptech.com");
    }
    
  
}
