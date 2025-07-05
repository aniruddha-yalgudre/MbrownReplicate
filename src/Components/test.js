useGSAP(() => {
    const svg = svgRef.current;
    const cursor = cursorRef.current;
    
    if (!svg || !cursor) return;

    // Set initial position
    gsap.set(cursor, { x: 0, y: 0 });

    const handleMouseMove = (e) => {
      const rect = svg.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      // Calculate distance from center
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const distance = Math.sqrt((x - centerX) ** 2 + (y - centerY) ** 2);
      const maxDistance = Math.min(rect.width, rect.height) / 3;
      
      // Only apply effect when cursor is close to the line
      if (distance < maxDistance) {
        const intensity = 1 - (distance / maxDistance);
        
        // Animate cursor position with curve effect
        gsap.to(cursor, {
          x: x,
          y: y,
          duration: 0.3,
          ease: "power2.out"
        });
        
        // Animate the path with curve effect
    //     gsap.to(svg.querySelector('.curved-line'), {
    //       attr: {
    //         d: `M 0,${rect.height/2} Q ${x},${y} ${rect.width},${rect.height/2}`
    //       },
    //       duration: 0.3,
    //       ease: "power2.out"
    //     });
    //   } else {
    //     // Reset to straight line when cursor is far
    //     gsap.to(svg.querySelector('.curved-line'), {
    //       attr: {
    //         d: `M 0,${rect.height/2} L ${rect.width},${rect.height/2}`
    //       },
    //       duration: 0.5,
    //       ease: "power2.out"
    //     });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);








  {/* <div className="linesvg w-full h-full absolute  z-50" ref={svgRef}>
        <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path
            className="curved-line "
            d="M 0,50 L 100,50"
            stroke="currentColor"
            strokeWidth="0.4"
            fill="white"
            opacity="0.8"
          />
          
          {/* <circle
              ref={cursorRef}
              cx="50"
              cy="50"
              r="0.5"
              fill="red"
              opacity="0.8"
              className="cursor-dot"
            /> */}
            </svg>

            </div> */}