gdjs.MenuSceneCode = {};
gdjs.MenuSceneCode.localVariables = [];
gdjs.MenuSceneCode.idToCallbackMap = new Map();
gdjs.MenuSceneCode.GDTxtTitleObjects1= [];
gdjs.MenuSceneCode.GDTxtTitleObjects2= [];
gdjs.MenuSceneCode.GDTxtContinueObjects1= [];
gdjs.MenuSceneCode.GDTxtContinueObjects2= [];
gdjs.MenuSceneCode.GDTxtNewGameObjects1= [];
gdjs.MenuSceneCode.GDTxtNewGameObjects2= [];
gdjs.MenuSceneCode.GDBgObjects1= [];
gdjs.MenuSceneCode.GDBgObjects2= [];
gdjs.MenuSceneCode.GDBtnClearObjects1= [];
gdjs.MenuSceneCode.GDBtnClearObjects2= [];
gdjs.MenuSceneCode.GDBtnContinueObjects1= [];
gdjs.MenuSceneCode.GDBtnContinueObjects2= [];
gdjs.MenuSceneCode.GDBtnNewGameObjects1= [];
gdjs.MenuSceneCode.GDBtnNewGameObjects2= [];
gdjs.MenuSceneCode.GDBtnMenuObjects1= [];
gdjs.MenuSceneCode.GDBtnMenuObjects2= [];


gdjs.MenuSceneCode.mapOfGDgdjs_9546MenuSceneCode_9546GDBtnContinueObjects1Objects = Hashtable.newFrom({"BtnContinue": gdjs.MenuSceneCode.GDBtnContinueObjects1});
gdjs.MenuSceneCode.mapOfGDgdjs_9546MenuSceneCode_9546GDBtnNewGameObjects1Objects = Hashtable.newFrom({"BtnNewGame": gdjs.MenuSceneCode.GDBtnNewGameObjects1});
gdjs.MenuSceneCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("BtnContinue"), gdjs.MenuSceneCode.GDBtnContinueObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.MenuSceneCode.mapOfGDgdjs_9546MenuSceneCode_9546GDBtnContinueObjects1Objects, runtimeScene, true, false, true);
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "click", false, 100, 1);
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Безымянная сцена", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BtnNewGame"), gdjs.MenuSceneCode.GDBtnNewGameObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.MenuSceneCode.mapOfGDgdjs_9546MenuSceneCode_9546GDBtnNewGameObjects1Objects, runtimeScene, true, false, true);
}
if (isConditionTrue_0) {
{gdjs.evtTools.storage.clearJSONFile("save");
}
{runtimeScene.getGame().getVariables().getFromIndex(0).setNumber(1);
}
{runtimeScene.getGame().getVariables().getFromIndex(1).setNumber(50);
}
{gdjs.evtTools.sound.playSound(runtimeScene, "click", false, 100, 1);
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Безымянная сцена", false);
}
}

}


};

gdjs.MenuSceneCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.MenuSceneCode.GDTxtTitleObjects1.length = 0;
gdjs.MenuSceneCode.GDTxtTitleObjects2.length = 0;
gdjs.MenuSceneCode.GDTxtContinueObjects1.length = 0;
gdjs.MenuSceneCode.GDTxtContinueObjects2.length = 0;
gdjs.MenuSceneCode.GDTxtNewGameObjects1.length = 0;
gdjs.MenuSceneCode.GDTxtNewGameObjects2.length = 0;
gdjs.MenuSceneCode.GDBgObjects1.length = 0;
gdjs.MenuSceneCode.GDBgObjects2.length = 0;
gdjs.MenuSceneCode.GDBtnClearObjects1.length = 0;
gdjs.MenuSceneCode.GDBtnClearObjects2.length = 0;
gdjs.MenuSceneCode.GDBtnContinueObjects1.length = 0;
gdjs.MenuSceneCode.GDBtnContinueObjects2.length = 0;
gdjs.MenuSceneCode.GDBtnNewGameObjects1.length = 0;
gdjs.MenuSceneCode.GDBtnNewGameObjects2.length = 0;
gdjs.MenuSceneCode.GDBtnMenuObjects1.length = 0;
gdjs.MenuSceneCode.GDBtnMenuObjects2.length = 0;

gdjs.MenuSceneCode.eventsList0(runtimeScene);
gdjs.MenuSceneCode.GDTxtTitleObjects1.length = 0;
gdjs.MenuSceneCode.GDTxtTitleObjects2.length = 0;
gdjs.MenuSceneCode.GDTxtContinueObjects1.length = 0;
gdjs.MenuSceneCode.GDTxtContinueObjects2.length = 0;
gdjs.MenuSceneCode.GDTxtNewGameObjects1.length = 0;
gdjs.MenuSceneCode.GDTxtNewGameObjects2.length = 0;
gdjs.MenuSceneCode.GDBgObjects1.length = 0;
gdjs.MenuSceneCode.GDBgObjects2.length = 0;
gdjs.MenuSceneCode.GDBtnClearObjects1.length = 0;
gdjs.MenuSceneCode.GDBtnClearObjects2.length = 0;
gdjs.MenuSceneCode.GDBtnContinueObjects1.length = 0;
gdjs.MenuSceneCode.GDBtnContinueObjects2.length = 0;
gdjs.MenuSceneCode.GDBtnNewGameObjects1.length = 0;
gdjs.MenuSceneCode.GDBtnNewGameObjects2.length = 0;
gdjs.MenuSceneCode.GDBtnMenuObjects1.length = 0;
gdjs.MenuSceneCode.GDBtnMenuObjects2.length = 0;


return;

}

gdjs['MenuSceneCode'] = gdjs.MenuSceneCode;
