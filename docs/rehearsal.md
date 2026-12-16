# How do I rehearse a project demo?

Pick one user with one problem. Show the input they start with and the result they get. Test the same path from a clean browser before presenting. Record a walkthrough or capture the key screens as a fallback, and clearly say when you're showing a recording.

Put the setup steps and demo link in your project README if your event asks for them. Review the submission rules for deadlines, video duration, and restrictions on prior work.

## Keyboard smoke test for the rehearsal timer

Build with `npm run build` and serve `out/` locally. Use a fresh browser profile so the test does not overwrite a saved plan. Repeat at a narrow phone width.

1. Starting at the top of the planner, use **Tab** to move through the fields. Replace each **Seconds** value with `1`. The total should read **0:04**.
2. Tab to **Start rehearsal**. Check that the focus outline is visible, then press **Enter**. **Problem** should appear, Start should be disabled, and **Reset** should be enabled.
3. Before the countdown ends, tab to **Reset** and press **Space**. Expect **0:04** and **Ready to rehearse**, with Start enabled and Reset disabled. Check that the clock stays still.
4. Use **Shift+Tab** to return to **Start rehearsal**. Press **Space** and let it finish. Look for **Problem**, **Walkthrough**, **Result**, then **Close** in order. At **0:00** expect **Time is up** and an enabled Start button.
