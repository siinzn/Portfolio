---
title: "Building a Shell"
date: "28-11-2026"
description: "Building a small Unix shell in C from scratch, and what i learned about processes along the way"
---

## Introduction

This is a small shell written in C. It reads a command, splits it into arguments, and either runs a built in like `cd` or starts an external program like `ls`. I followed two blogs for the structure, [Coding a shell using C](https://medium.com/@santiagobedoa/coding-a-shell-using-c-1ea939f10e7e) by Santiago Bedoa and [Write a Shell in C](https://brennan.io/2015/01/16/write-a-shell-in-c/) by Stephen Brennan. The code is on [GitHub](https://github.com/siinzn/Shell).

## The idea and why i wanted to build it

I use a terminal all the time but never really knew what a shell actually does. Turns out its a program that takes what you type and gets the kernel to run it. The kernel manages the system (memory, processes, files) but you cant talk to it directly, so the shell sits in between. I also wanted a C project that made me deal with memory properly, since the C++ i write usually cleans up after itself and C doesnt.

## How it works

A shell is basically a loop with 4 steps, **read, parse, execute, loop**.

**Read:** the blog showed an easy version with `getline`, but i did it manually with `getchar()` to see how it works. Characters go into a buffer, and when the buffer fills up `realloc` makes it bigger. It stops at a newline or EOF.

**Parse:** `strtok` splits the line on spaces into an array like `["ls", "-l", "/tmp", NULL]`. That `NULL` at the end matters because `execvp` uses it to know where the arguments stop.

**Execute:** external commands go through `fork()`, then the child calls `execvp()` and the parent waits with `waitpid()`. Built ins like `cd`, `env`, `help` and `exit` run inside the shell itself. `cd` has to, because if a child process ran it, only the child would change directory and the shell would stay where it was.

## Bugs and things that confused me

- I put quotes around the name in my header guard (`#ifndef "SHELL_H"`), which breaks it. Its a name, not a string.
- Got a linker error saying `read_line` was undefined. The function existed, i just only gave gcc some of the `.c` files. The header only promises a function exists, the linker is what actually has to find it.
- When i printed my tokens i got a bunch of `(null)` at the end. I looped using `sizeof(parsed_line)`, but thats just the size of a pointer, so it always looped 8 times. I should have looped until the `NULL`.
- Printing the original line also gave only the first word. `strtok` replaces each delimiter with `\0` inside the original string, so the tokens are pointers into the line, not copies. Which also means you cant free the line while still using them.
- Pushing to GitHub failed because they dont allow passwords for git anymore, had to set up an SSH key.

## The built ins

This was the part i struggled with the most and honestly i ended up looking at the blogs code for it. The tricky bit was the array of function pointers, one array of names and one array of functions, so the shell loops through the names and calls the matching function. Once it made sense it was actually a neat way to avoid a giant if else chain, adding a new built in is just adding it to both arrays.

## What i actually learned from this

Technically, i learned how `fork`, `exec` and `wait` fit together, why `cd` cant be an external program, how a buffer grows with `realloc`, and that C makes you free everything yourself. Also learned that tokens from `strtok` pointing into the original string can quietly bite you.

The next steps are Ctrl+C handling, redirection, quotes and pipes, which is where i think the more interesting stuff starts.
