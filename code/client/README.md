# TipTech QA IFrame
Windows:
choco install python2

Install required dependencies
```bash
	choco install python2
	SET PYTHON=C:\tools\pyhton\python.exe

Download and install CL.exe (Visual C++ Compiler)
https://www.microsoft.com/en-us/download/confirmation.aspx?id=40784

```bash
  npm install -g npm@latest
  npm install -g jspm
  npm install
  jspm install
```

The above installs npm modules and jspm modules for the framework

Once you've done that, you can run it by issuing the command

```bash
    gulp serve-dev
      --debug [optional]
      --debug-brk [optional]
```

Browsersync will open your browser to http://localhost:3000/



## Generating a Component
 To generate a new component (or iframe src/task) issue
 
```bash
    gulp component --name <component name>
        --parent [optional]
```
This will stub everything for you, but will not give you a link.
if you look at iplisting, it was generated via the component command.

##### src/client/app/components/iplisting
A link was added manually to 
##### src/client/app/common/navbar/navbar.html

```bash
        <span><a ui-sref="iplisting">iplisting</a></span>

```

# TODO:
    breakout the pieces not needed
    wrap in an iframe
    test bundling
    

a

npm install jspm gulp eslint eslint-config-angular eslint-config-standard eslint-plugin-angular eslint-plugin-es6-recommended eslint-tool-summarize -g 
npm install --save-dev
npm install jspm --save-dev
npm install --save-dev
gulp serve-dev
