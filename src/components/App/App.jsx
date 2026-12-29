import React, { Component } from "react";
import Section from "@/components/Section/Section.jsx"; //! ванільний CSS

import PlanesList from "@/components/PlanesList/PlanesList.jsx"; //! ванільний CSS

import aircrafts from "@/json/aircrafts.json";
import { Filtration } from "@/components/Filtration/Filtration.jsx";

console.log("airceafts:", aircrafts);
//! Приклад початкового сортування на ім'я (за полем name.brief)
aircrafts.sort((a, b) => a.name.brief.localeCompare(b.name.brief))
//! Сортування, в якому моделі, яких немає в наявності знаходяться в кінці списку
console.log("сортований за імям aircrafts :", aircrafts); //! 
aircrafts.sort((a,b) => Array.isArray(b.model.actualImages) - Array.isArray(a.model.actualImages));
//! Компонент-клас
export class App extends Component {
  state = {
    aircraftsArr: aircrafts,
    title: "Магазин моделей літальних апаратів",
    bgColor: "green",
    activeFilter: "all"
  };

  allFiltration = () => {
    console.log("Клік в кнопку All");
    this.setState({
      aircraftsArr: aircrafts,
      title: "Магазин моделей літальних апаратів",
      bgColor: "green",
      activeFilter: "all"
    });
  };

  planeFiltration = () => {
    console.log("Клік в кнопку Літаки");
    const types = "plane"
    const planes = aircrafts.filter((item) =>
      item.aircraftType === types)
    this.setState({
      aircraftsArr: planes,
      title: "Магазин моделей літаків",
      bgColor: "yellow",
      activeFilter: "plane"
    });
  };

  biplaneFiltration = () => {
    console.log("Клік в кнопку Біплани");
    const types = "biplane"
    const biplanes = aircrafts.filter((item) =>
      item.aircraftType === types)
    this.setState({
      aircraftsArr: biplanes,
      title: "Магазин моделей біпланів",
      bgColor: "lightpink",
      activeFilter: "biplane"
    });
  }


  helicopterFiltration = () => {
    console.log("Клік в кнопку Вертольоти");
    const types = "helicopter"
    const helicopter = aircrafts.filter((item) =>
      item.aircraftType === types)
    this.setState({
      aircraftsArr: helicopter,
      title: "Магазин моделей гелікоптерів",
      bgColor: "lightblue",
       activeFilter: "helicopter"
    });

  };


  render() {
    const { aircraftsArr, title, bgColor } = this.state
    console.log("-------------------------------------------")
    console.log("aircraftsArr:", aircraftsArr);
    console.log("title:", title);
    console.log("bgColor:", bgColor);
    console.log("-------------------------------------------")

    return (
      <>
        {/* //! Filtration */}
        <Filtration
          onAllFiltration={this.allFiltration}
          onPlaneFiltration={this.planeFiltration}
          onBiplaneFiltration={this.biplaneFiltration}
          onHelicopterFiltration={this.helicopterFiltration}
          activeFilter = {this.state.activeFilter}
        />
        {/* //! список літальних апаратів */}
        <Section
          isOn={true}
          title={title}
          bgColor={bgColor}
        >
          <h3>Загальна кількість типів ЛА: {aircrafts.length}</h3>
          <PlanesList items={aircraftsArr} />
        </Section>
      </>
    );
  }
}
