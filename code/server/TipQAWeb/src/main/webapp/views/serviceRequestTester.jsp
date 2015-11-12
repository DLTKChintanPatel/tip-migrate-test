<%@ page language="java" contentType="text/html; charset=ISO-8859-1"
         pageEncoding="ISO-8859-1"%>
<%@taglib uri="http://www.springframework.org/tags" prefix="spring"%>
<%@ taglib prefix="s" uri="http://www.springframework.org/tags/form"%>
<!DOCTYPE html>
<html>
    <head>
        <meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
        <title>JSP Page</title>
    </head>
    <body>
         <s:form method="POST" action="/TipQAWeb/testLogin" >
            <h1>The Old Login</h1>
            <input type="submit" value="Submit"/>
         </s:form>
        <s:form method="POST" action="/TipQAWeb/testReceivingInspection" >
            <h1>Receiving Inspection </h1>
            <input type="submit" value="Submit"/>
        </s:form>
        <s:form method="POST" action="/TipQAWeb/testReceivingCorrectiveAction" >
            <h1>Corrective Action</h1>
            <input type="submit" value="Submit"/>
        </s:form>
        <s:form method="POST" action="/TipQAWeb/itemApproval" >
            <h1>Item Approval</h1>
            <input type="submit" value="Submit"/>
        </s:form>
        <s:form method="POST" action="/TipQAWeb/testIntegration/WOComplete" >
            <h1>Work Order Complete</h1>
            <input type="submit" value="Submit"/>
        </s:form>

        <s:form method="POST" action="/TipQAWeb/testReceivingNonconformance" >
            <h1>Nonconformance</h1>
            <input type="submit" value="Submit"/>
        </s:form>
        <s:form method="POST" action="/TipQAWeb/testReceivingCommodity" >
            <h1>Commodity</h1>
            <input type="submit" value="Submit"/>
        </s:form>
        <s:form method="POST" action="/TipQAWeb/testReceivingInspectionListing" >
            <h1>IFRAME Inspection Listing</h1>
            <input type="submit" value="Submit"/>
        </s:form>
        <br>
        <div class="alert alert-danger" ng-show="error">
                There was a problem logging in. Please try again.
        </div>
        <s:form role="form" ng-submit="login()">
                <div class="form-group">
                        <label for="username">Username:</label> <input type="text"
                                class="form-control" id="username" name="username" ng-model="credentials.username"/>
                </div>
                <div class="form-group">
                        <label for="password">Password:</label> <input type="password"
                                class="form-control" id="password" name="password" ng-model="credentials.password"/>
                </div>
                <button type="submit" class="btn btn-primary">Submit</button>
        </s:form>
                <script src="js/login.js"></script>
    </body>
</html>
