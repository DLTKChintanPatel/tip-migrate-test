Import Project
1. Open Intellij
2. Import project
3. Select \server\SQLViewUtilty\SQLViewUtiltyApplication\pom.xml and click ok

Set OpenJDK
4. Select File->Project Structure.
5 Select SDK under Platform in Setting on the left menu bar.
6.Check whether the installed open JDK version is available and selected.
7. If the open JDK version is available, select that version. 
8. If not, hit + from the left panel and select JDK from the drop down menu. 
9. Locate the openJDK directory from the modal and hit ok. 
10. Select the newly added JDK version.
11. Select Project under Project Setting on the left menu bar.
12. Change the Project SDK to match the added JDK version from the drop down menu.
13. Select Module under Project Setting. Select Dependencies tab.
14. Change the Modules SDK to match the added JDK version from the drop down menu.

Set JFX library
15. Select Libraries under Project Setting.
16. Hit + button from left panel. Select Java from the dropdown and locate javafx-sdk\lib directory from the modal and select OK.
17. Select OK on project structure modal.
18. Select Run->Edit Configuration. Select Configuration tab.
19. Change VM options to the following
	--module-path "path_to_jfx_library\javafx-sdk-11.0.2\lib"  --add-modules javafx.controls,javafx.fxml

20. Replace the path with your javafx-sdk lib directory path.
21. Select Apply and OK.

Run
21. Build project
22. Right click SQLViewUtilty Class from the project tree and select Run SQLViewUtilty.main() (needed first time to create configuration)
23. Next time, clicking the run button will work.

Troubleshoot
24. If your SQLViewUtilty will not open by double click in Linux server, please right click and go Properties > Permission tab and then checked the option Allow executing file as program
