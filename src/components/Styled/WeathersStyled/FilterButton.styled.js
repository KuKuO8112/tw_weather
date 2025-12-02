import styled from "styled-components";

const FilterButton = styled.button`
  background-color: ${(props) => (props.clicked === 1 ? "#FF6060" : "#4A4AFF")};
  color: white;
  border: none;
`;

export default FilterButton;
