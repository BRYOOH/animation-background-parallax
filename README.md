# BackGround parallax
## Smooth scroll animation
This is a react application created to see the effects of useScroll, useTransform from framer-motion and lenis scroll on a container. There are four containers.two with the effect two without.
## Developer Manual
Install the foloowing packages

 `npm install lenis` - for lenis smooth scroll

`npm install framer-motion` - for useScroll and useTranform


### QuickNote
The app.js file should have the lenis scroll initialization code 

```
useEffect(()=>{
    const lenis = new Lenis();
    function raf(time){
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)
  },[])
```
  
## Contributor Expectation
Anyone who is familiar with the`scrollXProgress in useScroll` is invited to collaborate. 

You can clone the repo, add a new page before the last blank page of a custom component ,then publish on a new custom branch and push `DON'T ADD DIRECTLY TO MAIN`
